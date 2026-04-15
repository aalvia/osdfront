import React, { useContext, useEffect, useMemo, useRef, useState } from "react"
import { consoleLog } from "services/console-log.helper"
import { SecurityController } from "services/security.controller"
import {
    onCancelCreateLocation,
    onCancelUpdateLocation
} from "services/security.use-cases"
import {
    ChildrenModuleResourceData,
    CreateUpdateModuleResourceRequest,
    DataTableActions,
    ElementIteration,
    FieldValidationType,
    FormComponentPropsRef,
    FormResult,
    GenericResponse,
    IconFamily,
    IFormField,
    ResponseCodeDB,
    ToastActionId,
    TypeFormField
} from "shared-types"
import { DictionaryContext } from "ui_components/dictionary.provider"
import { FormComponent } from "ui_components/form.component"
import { getIndexField } from "ui_components/get-index-field.helper"
import { IconComponent } from "ui_components/icon.component"
import { useLoadingData } from "ui_components/loading-data.hook"
import { useSidebarContentHook } from "ui_components/sidebar-content.hook"
import { ToastContext } from "ui_components/toast.provider"
import { textToUrlPath } from "ui_components/truncate-text.helper"
import { DataTableResourceProfileAction, EMPTY_RESOURCE_PROFILE_UUID, ModuleLevel, ResourceProfileField } from '.'

const toastId = ToastActionId.resourcesProfile

export const useResourcesProfileFormHook = (props: Record<string, any>) => {

    const {
        orderItems,
        selectedModule,
        iconItems,
        sidebarActionRef,
        itemSelectedRef,
        moduleLevel,
        setSidebarAction,
        setItemSelected,
        onGetAllModules,
        callBack
    } = { ...props }

    const {
        getLabelLanguage
    } = useContext(DictionaryContext)

    const {
        hideToast,
        showToast
    } = useContext(ToastContext)

    const {
        titleCreate,
        titleUpdate,
        submitButtonCreate,
        submitButtonUpdate,
        nameLabel,
        namePlaceholder,
        nameHint,
        nameDefaultValue,
        urlLabel,
        urlPlaceholder,
        urlHint,
        iconLabel,
        iconHint,
        assetLabel,
        assetPlaceholder,
        assetHint,
        assetDefaultValue,
        microserviceLabel,
        microservicePlaceholder,
        microserviceHint,
        controllerLabel,
        controllerPlaceholder,
        controllerHint,
        resourceNameLabel,
        resourceNamePlaceholder,
        resourceNameHint,
        orderLabel
    } = getLabelLanguage('administration.systemSetup.resourcesProfile.form')

    const submitData = useLoadingData()
    const loadingData = useLoadingData()

    const itemSelected: ChildrenModuleResourceData = useMemo(() => {
        return itemSelectedRef?.current?.idModule ? { ...itemSelectedRef.current } : null
    }, [
        itemSelectedRef?.current
    ])

    const sidebarAction: DataTableActions | DataTableResourceProfileAction = useMemo(() => {
        return sidebarActionRef?.current
    }, [
        sidebarActionRef?.current
    ])

    const selectedIconTemplate = (icon: ElementIteration, templateProps: Record<string, any>) => {
        if (!icon) return <span>{templateProps.placeholder}</span>;
        return (
            <div className="flex align-items-center">
                <IconComponent family={icon.code as IconFamily} name={icon.name} container={{ padding: 0, marginRight: 10 }} />
                <div>{icon.name}</div>
            </div>
        );
    };

    const iconOptionTemplate = (icon: ElementIteration) => {
        if (!icon) return null
        return (
            <div className="flex align-items-center">
                <IconComponent family={icon.code as IconFamily} name={icon.name} container={{ padding: 0, marginRight: 10 }} />
                <div>{icon.name}</div>
            </div>
        );
    };

    const formRef = useRef<FormComponentPropsRef>(null)

    const [fields, setFields] = useState<IFormField[]>([
        {
            field: ResourceProfileField.isParent,
            type: TypeFormField.checkBox,
            value: [],
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: false,
            active: true,
            extraData: {
                level: [
                    ModuleLevel.main,
                    ModuleLevel.parent
                ],
                data: [
                    { code: ResourceProfileField.isParent, name: ResourceProfileField.isParent }
                ]
            },
        },
        {
            field: ResourceProfileField.name,
            label: nameLabel,
            placeholder: namePlaceholder,
            type: TypeFormField.input,
            value: nameDefaultValue,
            hint: nameHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: true,
            extraData: {
                level: [
                    ModuleLevel.main,
                    ModuleLevel.parent,
                    ModuleLevel.child
                ]
            },
        },
        {
            field: ResourceProfileField.url,
            label: urlLabel,
            placeholder: urlPlaceholder,
            type: TypeFormField.input,
            value: '',
            hint: urlHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: true,
            extraData: {
                level: [
                    ModuleLevel.main,
                    ModuleLevel.parent,
                    ModuleLevel.child
                ]
            },
        },
        {
            field: ResourceProfileField.icon,
            label: iconLabel,
            type: TypeFormField.dropdown,
            value: null,
            valueTemplate: selectedIconTemplate,
            itemTemplate: iconOptionTemplate,
            hint: iconHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: true,
            required: true,
            active: true,
            config: {
                dropdown: {
                    enableFilter: true,
                }
            },
            extraData: {
                level: [
                    ModuleLevel.main,
                    ModuleLevel.parent
                ],
                data: []
            },
        },
        {
            field: ResourceProfileField.asset,
            label: assetLabel,
            placeholder: assetPlaceholder,
            type: TypeFormField.input,
            value: assetDefaultValue,
            hint: assetHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: true,
            extraData: {
                level: [
                    ModuleLevel.main,
                    ModuleLevel.parent,
                    ModuleLevel.child
                ]
            },
        },
        {
            field: ResourceProfileField.microservice,
            label: microserviceLabel,
            placeholder: microservicePlaceholder,
            type: TypeFormField.input,
            value: '',
            hint: microserviceHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: true,
            extraData: {
                level: [
                    ModuleLevel.main
                ]
            },
        },
        {
            field: ResourceProfileField.controller,
            label: controllerLabel,
            placeholder: controllerPlaceholder,
            type: TypeFormField.input,
            value: '',
            hint: controllerHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: true,
            extraData: {
                level: [
                    ModuleLevel.main
                ]
            },
        },
        {
            field: ResourceProfileField.resourceName,
            label: resourceNameLabel,
            placeholder: resourceNamePlaceholder,
            type: TypeFormField.input,
            value: '',
            hint: resourceNameHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: true,
            extraData: {
                level: [
                    ModuleLevel.main
                ]
            },
        },
        {
            field: ResourceProfileField.order,
            label: orderLabel,
            type: TypeFormField.dropdown,
            value: {},
            validationType: FieldValidationType.none,
            dirty: false,
            valid: true,
            required: true,
            active: false,
            config: {
                dropdown: {
                    enableFilter: true,
                }
            },
            extraData: {
                level: [
                    ModuleLevel.parent,
                    ModuleLevel.child
                ],
                data: []
            },
        },
    ])
    const fieldsRef = useRef<IFormField[]>([])
    fieldsRef.current = fields

    const onCloseSidebar = () => {
        submitData.setData(null)
        onCancelUpdateLocation()
        onCancelCreateLocation()
        setSidebarAction(null)
        setItemSelected(null)
        const auxFields = formRef?.current?.onResetForm?.()
        setFields(auxFields)
    }

    const sidebar = useSidebarContentHook({
        onClose: onCloseSidebar
    })

    useEffect(() => {
        onChangeActionSidebar()
    }, [
        sidebarAction
    ])

    useEffect(() => {
        onFillFields()
    }, [
        iconItems,
        orderItems,
        sidebarAction,
        sidebar?.displayRef?.current
    ])

    useEffect(() => {
        onChangeParent()
    }, [
        fieldsRef?.current?.[getIndexField(fieldsRef?.current, ResourceProfileField.isParent)]?.value?.[0]?.code,
        sidebar?.displayRef?.current
    ])

    useEffect(() => {
        onChangeName()
    }, [
        fieldsRef?.current?.[getIndexField(fieldsRef?.current, ResourceProfileField.name)]?.value,
        sidebar?.displayRef?.current
    ])

    const onChangeActionSidebar = () => {
        switch (sidebarAction as any) {
            case DataTableActions.create:
                sidebar.onChangeDisplay(true, {
                    title: titleCreate
                })
                break;
            case DataTableActions.update:
                sidebar.onChangeDisplay(true, {
                    title: titleUpdate
                })
                break;
            case DataTableActions.view:
                sidebar.onChangeDisplay(true)
                break;
            case DataTableResourceProfileAction.createChild:
                sidebar.onChangeDisplay(true, {
                    title: `${submitButtonCreate} ${itemSelected?.name}`
                })
                break;
            case DataTableResourceProfileAction.updateChild:
                sidebar.onChangeDisplay(true, {
                    title: `${submitButtonUpdate} ${itemSelected?.name}`
                })
                break;
            case DataTableResourceProfileAction.viewChild:
                sidebar.onChangeDisplay(true)
                break;
            default:
                break;
        }
    }

    const onChangeParent = () => {
        if (!sidebar?.displayRef?.current) return null
        if (!sidebarAction) return null
        const excludeActions = [
            DataTableActions.delete,
            DataTableResourceProfileAction.deleteChild
        ]
        if (excludeActions.some(ea => ea === sidebarAction)) return null
        const fillForms = [
            DataTableActions.view,
            DataTableActions.create,
            DataTableActions.update,
            DataTableResourceProfileAction.viewChild,
            DataTableResourceProfileAction.createChild,
            DataTableResourceProfileAction.updateChild
        ]

        if (fillForms.some(f => f === sidebarAction)) {
            const auxFields = [...fieldsRef.current]
            const [
                indexParent,
                indexMicroservice,
                indexController,
                indexResource
            ] = getIndexField(auxFields, [
                ResourceProfileField.isParent,
                ResourceProfileField.microservice,
                ResourceProfileField.controller,
                ResourceProfileField.resourceName
            ])
            const active = auxFields[indexParent].extraData.level.some(l => l === moduleLevel) && auxFields[indexParent].value?.length <= 0
            auxFields[indexMicroservice].active = active
            auxFields[indexController].active = active
            auxFields[indexResource].active = active
            setFields(auxFields)
        }
    }

    const onChangeName = () => {
        if (!sidebar?.displayRef?.current) return null
        if (!sidebarAction) return null
        const excludeActions = [
            DataTableActions.delete,
            DataTableResourceProfileAction.deleteChild
        ]
        if (excludeActions.some(ea => ea === sidebarAction)) return null
        const fillForms = [
            DataTableActions.create,
            DataTableResourceProfileAction.createChild
        ]

        if (fillForms.some(f => f === sidebarAction)) {
            const auxFields = [...fieldsRef.current]
            const [
                indexName,
                indexUrl
            ] = getIndexField(auxFields, [
                ResourceProfileField.name,
                ResourceProfileField.url
            ])
            const name = auxFields[indexName].value?.trim?.()?.length > 0 ? `/${auxFields[indexName].value}` : auxFields[indexName].value
            auxFields[indexUrl].value = textToUrlPath(`${itemSelected?.url ?? ''}${name ?? ''}`)
            auxFields[indexUrl].valid = !!auxFields[indexUrl].value
            auxFields[indexUrl].dirty = !!auxFields[indexUrl].value
            setFields(auxFields)
        }
    }

    const onFillFields = () => {
        if (!sidebar?.displayRef?.current) return null
        if (!sidebarAction) return null
        const excludeActions = [
            DataTableActions.delete,
            DataTableResourceProfileAction.deleteChild
        ]
        if (excludeActions.some(ea => ea === sidebarAction)) return null
        const fillForms = [
            DataTableActions.view,
            DataTableActions.update,
            DataTableResourceProfileAction.viewChild,
            DataTableResourceProfileAction.updateChild
        ]
        const isFill = fillForms.some(i => i === sidebarAction)
        const auxFields = [...fieldsRef.current]
        const [
            indexParent,
            indexIcon,
            indexUrl,
            indexOrder
        ] = getIndexField(auxFields, [
            ResourceProfileField.isParent,
            ResourceProfileField.icon,
            ResourceProfileField.url,
            ResourceProfileField.order
        ])
        auxFields[indexIcon].extraData = {
            ...auxFields[indexIcon].extraData,
            data: iconItems
        }
        auxFields[indexOrder].extraData = {
            ...auxFields[indexOrder].extraData,
            data: orderItems
        }
        auxFields[indexParent].disabled = moduleLevel !== ModuleLevel.main
        auxFields[indexParent].value = moduleLevel === ModuleLevel.parent ? auxFields[indexParent].extraData.data : []
        auxFields[indexUrl].value = itemSelected?.[ResourceProfileField.url] ?? ''
        auxFields[indexUrl].valid = !!auxFields[indexUrl].value
        auxFields[indexUrl].dirty = !!auxFields[indexUrl].value
        const defaultIcon = iconItems?.[0]
        const generateIcon = (): ElementIteration => {
            const splitIcon = itemSelected[ResourceProfileField.icon].split('-')
            return isFill ? iconItems?.find?.(i => i?.name === splitIcon?.[1]) : defaultIcon
        }
        auxFields[indexIcon].value = itemSelected?.[ResourceProfileField.icon] ? generateIcon() : defaultIcon
        auxFields[indexIcon].valid = !!auxFields[indexIcon].value
        auxFields[indexIcon].dirty = !!auxFields[indexIcon].value
        auxFields[indexOrder].value = auxFields[indexOrder].extraData?.data?.find?.(item => item?.code === itemSelected?.idModule)
        auxFields[indexOrder].valid = !!auxFields[indexOrder].value
        auxFields[indexOrder].dirty = !!auxFields[indexOrder].value
        const excludeFields = [
            ResourceProfileField.icon,
            ResourceProfileField.order,
            ResourceProfileField.isParent
        ]
        auxFields.forEach((field) => {
            field.dirty = false
            field.active = field.extraData.level.some(l => l === moduleLevel)
            if (itemSelected?.idModule && isFill && field?.active) {
                field.dirty = true
                switch (field.type) {
                    case TypeFormField.dropdown:
                        if (!excludeFields.some(ef => ef === field.field)) {
                            field.value = field?.extraData?.data?.find?.(item => item?.code === itemSelected?.[field.field])
                        };
                        field.valid = !!field?.value
                        break;
                    case TypeFormField.checkBox:
                        if (!excludeFields.some(ef => ef === field.field)) {
                            field.value = itemSelected[field.field] ? field.extraData.data : []
                        };
                        field.valid = field.value?.length > 0
                        break;
                    default:
                        field.value = itemSelected[field.field]
                        field.valid = !!field?.value
                        break;
                }
            }
        })
        auxFields[indexOrder].active = isFill && auxFields[indexOrder].extraData.level.some(l => l === moduleLevel)
        auxFields[indexParent].active = auxFields[indexParent].extraData.level.some(l => l === moduleLevel)
        setFields(auxFields)
    }

    const onChangeField = (data: IFormField[]) => {
        setFields([...data])
    }

    const handlerSubmit = async (data: FormResult) => {
        hideToast(toastId)
        if (data?.valid) {
            submitData.onChangeLoading(
                true
            )
            setFields([...data.raw])
            const isParent = data?.data?.[ResourceProfileField.isParent]?.length > 0
            const idParent = isParent ? selectedModule?.code : EMPTY_RESOURCE_PROFILE_UUID
            const body: CreateUpdateModuleResourceRequest = {
                ...data.data,
                idLegacy: selectedModule?.extraData?.idLegacy,
                [ResourceProfileField.icon]: data.data[ResourceProfileField.icon]?.extraData?.icon,
                [ResourceProfileField.parent]: moduleLevel === ModuleLevel.main ? idParent : itemSelected?.idModule,
            }
            delete body?.[ResourceProfileField.order]
            delete body?.[ResourceProfileField.isParent]
            let result: GenericResponse = undefined
            switch (true) {
                case sidebarAction === DataTableActions.create || sidebarAction === DataTableResourceProfileAction.createChild:
                    result = await SecurityController.insertModule(body)
                    break;
                case sidebarAction === DataTableActions.update || sidebarAction === DataTableResourceProfileAction.updateChild:
                    result = await SecurityController.updateModule(body)
                    break;
                default:
                    break;
            }
            consoleLog('handlerSubmit', result, body)
            const success = result.status === ResponseCodeDB.success
            if (success) {
                sidebar.onChangeDisplay(false)
                if (moduleLevel === ModuleLevel.main) {
                    isParent ? callBack?.() : onGetAllModules?.();
                } else if (moduleLevel === ModuleLevel.parent || moduleLevel === ModuleLevel.child) {
                    callBack?.();
                }
            }
            submitData.onChangeLoading(
                false
            )
            showToast({
                id: toastId,
                title: sidebarAction === DataTableActions.update ? titleUpdate : titleCreate,
                subtitle: result?.message,
                resultCode: result?.status
            })
        }
    };

    const renderForm = useMemo(() => {
        let textSubmit: string = null
        switch (sidebarAction) {
            case DataTableActions.create:
                textSubmit = submitButtonCreate
                break;
            case DataTableActions.update:
                textSubmit = submitButtonUpdate
                break;
            default:
                break;
        }
        return (
            <FormComponent
                ref={formRef}
                fields={fieldsRef.current}
                handlerSubmitText={textSubmit}
                containerStyle={{ padding: '10%' }}
                handlerSubmit={(data) => handlerSubmit(data)}
                renderBottomSubmitForm={sidebarAction === DataTableActions.view ? () => <></> : null}
                onChangeField={onChangeField}
                loading={submitData?.loadingsRef?.current?.find}
                disabled={sidebarAction === DataTableActions.view}
            />
        )
    }, [
        fieldsRef?.current,
        sidebarAction,
        submitData?.loadingsRef?.current?.find
    ])

    return {
        sidebar,
        renderForm
    }
}