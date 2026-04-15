import React, { useCallback, useContext, useEffect, useMemo, useRef, useState } from "react"
import { consoleLog } from "services/console-log.helper"
import { SecurityController } from "services/security.controller"
import { onCancelGetAllModules } from "services/security.use-cases"
import {
    AccessType,
    ButtonIconPosition,
    DataTableActions,
    ElementIteration,
    FieldValidationType,
    FormComponentPropsRef,
    IconFamily,
    IFormField,
    InputIconPosition,
    ModuleResourceData,
    ModuleResourceResponse,
    NavigationPage,
    PermissionType,
    TypeFormField,
    TypeLoading
} from "shared-types"
import { useActivePermission } from "ui_components/active-permission.hook"
import { ButtonComponent } from "ui_components/button.component"
import { DictionaryContext } from "ui_components/dictionary.provider"
import { FormComponent } from "ui_components/form.component"
import { getIndexField } from "ui_components/get-index-field.helper"
import { IconComponent } from "ui_components/icon.component"
import { useLoadingData } from "ui_components/loading-data.hook"
import { colors } from "ui_components/resources.util"
import { ResourceProfileFilter } from '.'

const BUTTON_STYLES: React.CSSProperties = {
    borderRadius: 3.5,
    padding: 9,
    marginLeft: 5,
    marginBottom: 'auto'
}

export const useResourcesProfileFiltersHook = (props: Record<string, any>) => {

    const {
        onPressActionFilter
    } = {...props}

    const {
        getLabelLanguage
    } = useContext(DictionaryContext)

    const {
        hasAccessPermission
    } = useActivePermission()

    const {
        filterSearchPlaceholder,
        filterModulePlaceholder
    } = getLabelLanguage('administration.systemSetup.resourcesProfile.filter')

    const moduleData = useLoadingData<ModuleResourceResponse, ModuleResourceData>({ dataKey: 'data' })

    const formFilterRef = useRef<FormComponentPropsRef>(null)

    const [filters, setFilters] = useState<IFormField[]>([
        {
            field: ResourceProfileFilter.search,
            placeholder: filterSearchPlaceholder,
            type: TypeFormField.input,
            value: '',
            hint: '',
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: false,
            active: true,
            config: {
                sizes: {
                    xs: 6,
                    sm: 4,
                    md: 3,
                    lg: 3,
                    xl: 3,
                    xxl: 3,
                    xxxl: 3
                },
                input: {
                    loading: false,
                    timeOutSearch: 1,
                    isSearch: true,
                    enableIconInput: true,
                    iconPosition: InputIconPosition.right,
                    icon: <IconComponent family={IconFamily.ion5} name='IoSearchOutline' size={18} container={{ padding: 0 }} />,
                    
                },
            }
        },
        {
            field: ResourceProfileFilter.module,
            placeholder: filterModulePlaceholder,
            type: TypeFormField.dropdown,
            value: null,
            hint: '',
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: false,
            active: true,
            config: {
                sizes: {
                    xs: 6,
                    sm: 8,
                    md: 6,
                    lg: 4,
                    xl: 3,
                    xxl: 3,
                    xxxl: 3
                },
                dropdown: {
                    enableFilter: true,
                }
            },
            extraData: {
                data: []
            }
        },
    ])
    const filtersRef = useRef<IFormField[]>([])
    filtersRef.current = filters

    const moduleItems: ElementIteration[] = useMemo(() => {
        let items = null
        if (moduleData?.dataRef?.current) {
            items = moduleData.existDataList() ? moduleData.getDataList().map(item => ({
                code: item.idModule,
                name: item.name,
                extraData: {
                    idLegacy: item?.idLegacy
                }
            })) : []
        }
        return items
    }, [
        moduleData?.dataRef?.current
    ])

    const selectedModule: ElementIteration = useMemo(() => {
        return filtersRef?.current?.[getIndexField(filtersRef?.current, ResourceProfileFilter.module)]?.value
    }, [
        filtersRef?.current?.[getIndexField(filtersRef?.current, ResourceProfileFilter.module)]?.value
    ])

    useEffect(() => {
        onGetAllModules()
        return () => {
            onCancelGetAllModules()
        }
    }, [])

    useEffect(() => {
        onFillFiltersData()
    }, [
        moduleItems
    ])

    const onFillFiltersData = () => {
        const auxFilters = [...filtersRef.current]
        const indexType = getIndexField(auxFilters, ResourceProfileFilter.module)
        auxFilters[indexType].value = moduleItems?.[0]
        auxFilters[indexType].extraData.data = moduleItems
        setFilters(auxFilters)
    }

    const onGetAllModules = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        moduleData.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const result = await SecurityController.getAllModules()
        consoleLog('onGetAllModules', result)
        moduleData.setData(result)
        moduleData.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
    }

    const onChangeFilter = (data: IFormField[]) => {
        const indexSearch = getIndexField(data, ResourceProfileFilter.search)
        if (typeof data[indexSearch]?.config?.input?.loading === 'boolean' && data[indexSearch]?.config?.input?.loading) {
            data[indexSearch].config.input.loading = false
        }
        setFilters([...data])
    }

    const onPressAction = (action: any) => {
        const moduleItem = moduleData.getDataList().find(item => item?.idModule === selectedModule?.code)
        onPressActionFilter(action, moduleItem)
    }

    const renderButtonCreate = useMemo(() => {
        if (!hasAccessPermission(PermissionType.resource, NavigationPage.adminSystemSetupResourcesProfile, AccessType.create)) return null
        return (
            <ButtonComponent
                rounded={false}
                onPressButton={() => onPressAction(DataTableActions.create)}
                icon={<IconComponent family={IconFamily.feather} name='FiPlus' color={colors.white} />}
                iconPos={ButtonIconPosition.left}
                className='btn-secondary btn-icon'
                container={BUTTON_STYLES}
            />
        )
    }, [
        filtersRef?.current
    ])

    const renderButtonUpdate = useMemo(() => {
        if (!hasAccessPermission(PermissionType.resource, NavigationPage.adminSystemSetupResourcesProfile, AccessType.edit)) return null
        return (
            <ButtonComponent
                rounded={false}
                onPressButton={() => onPressAction(DataTableActions.update)}
                icon={<IconComponent family={IconFamily.feather} name='FiEdit' color={colors.white} />}
                iconPos={ButtonIconPosition.left}
                className='btn-secondary btn-icon'
                container={BUTTON_STYLES}
            />
        )
    }, [
        filtersRef?.current
    ])

    const renderButtonDelete = useMemo(() => {
        if (!hasAccessPermission(PermissionType.resource, NavigationPage.adminSystemSetupResourcesProfile, AccessType.delete)) return null
        return (
            <ButtonComponent
                rounded={false}
                onPressButton={() => onPressAction(DataTableActions.delete)}
                icon={<IconComponent family={IconFamily.feather} name='FiTrash2' color={colors.white} />}
                iconPos={ButtonIconPosition.left}
                className='btn-warning btn-icon'
                container={BUTTON_STYLES}
            />
        )
    }, [
        filtersRef?.current
    ])

    const renderRightFieldComponent = useCallback((field: IFormField) => {
        if (field.field !== ResourceProfileFilter.module) return null
        const module = !!field?.value?.code
        return (
            <div>
                { renderButtonCreate }
                {/** { module ? renderButtonUpdate : null} */}
                { module ? renderButtonDelete : null}
            </div>
        )
    }, [
        filtersRef?.current
    ])

    const renderFilters = useMemo(() => {
        return (
            <FormComponent
                ref={formFilterRef}
                fields={filtersRef.current}
                containerStyle={{
                    padding: 0,
                    width: '100%'
                }}
                renderBottomSubmitForm={() => <></>}
                onChangeField={onChangeFilter}
                renderRightFieldComponent={renderRightFieldComponent}
            />
        )
    }, [
        filtersRef?.current
    ])

    return {
        selectedModule,
        moduleItems,
        filtersRef,
        formFilterRef,
        renderFilters,
        onGetAllModules
    }
}