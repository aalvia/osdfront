import React, { useContext, useEffect, useMemo, useState } from "react";
import { AccessType, AlertAction, ButtonIconPosition, DataTableActions, IconFamily, NavigationPage, PaletteColors, PermissionType, TypeLoading } from "shared-types";
import { useActivePermission } from "ui_components/active-permission.hook";
import { ButtonComponent } from "ui_components/button.component";
import { DataTableComponent } from "ui_components/data-table.component";
import { DictionaryContext } from "ui_components/dictionary.provider";
import { getIndexField } from "ui_components/get-index-field.helper";
import { InstrumentsFilter, useClinicalInstrumentFormHook, useClinicalInstrumentsFiltersHook } from '.';
import { colors } from "ui_components/resources.util";
import { useAlertConfirmHook } from "ui_components/alert-confirm.hook";
import { IconComponent } from "ui_components/icon.component";
import { useLoadingData } from "ui_components/loading-data.hook";

export const useClinicalInstrumentsHook = () => {

    const {
        hasAccessPermission,
        hasPermissionProfile
    } = useActivePermission()

    const {
        getLabelLanguage
    } = useContext(DictionaryContext)

    const {
        title,
        textNew
    } = getLabelLanguage('administration.clinicalManagement.clinicalInstruments')

    const {
        filtersRef,
        formFilterRef,
        renderFilters
    } = useClinicalInstrumentsFiltersHook()

    const [itemSelected, setItemSelected] = useState<any>(null)
    const [sidebarAction, setSidebarAction] = useState<DataTableActions>(null)
    const findData = useLoadingData<any, any>({ dataKey: 'data' })

    const {
        sidebar,
        renderForm
    } = useClinicalInstrumentFormHook({
        sidebarAction,
        itemSelected,
        setSidebarAction,
        setItemSelected
    })

    const onCloseAlert = (action: AlertAction, data: any) => {
        switch (action) {
            case AlertAction.confirm:
                data?.extraData?.action?.()
                break;
            case AlertAction.cancel:
                data?.extraData?.cancelAction?.()
                break;
            default:
                break;
        }
    }

    const alert = useAlertConfirmHook({
        onClose: onCloseAlert
    })

    useEffect(() => {
        /*onGetGoals()
        return () => {
            onCancelGetAllGoals?.()
        }*/
    }, [
        filtersRef?.current?.[getIndexField(filtersRef.current, InstrumentsFilter.client)].value?.code,
        filtersRef?.current?.[getIndexField(filtersRef.current, InstrumentsFilter.search)].value
    ])

    const onDeleteInstrument = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        findData.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
    }

    const onPressAction = (action: DataTableActions, data: any) => {
        setSidebarAction(action)
        setItemSelected(data)
        if (action === DataTableActions.delete) {
            const tint = colors.warning as PaletteColors
            alert.onChangeDisplay(true, {
                title,
                message: 'Do you agree to delete the record?',
                subMessage: 'This action cannot be reversed',
                color: tint,
                icon: <IconComponent family={IconFamily.fontAwesome6} name='FaCircleExclamation' color={tint} size={25} />,
                extraData: {
                    colorClassName: 'warning',
                    action: onDeleteInstrument
                }
            })
        }
    }


    const renderEndContent = useMemo(() => {
        const hasPermission = hasAccessPermission(PermissionType.resource, NavigationPage.adminClinicalInstruments, AccessType.create)
        if (hasPermission) {
            return (
                <div>
                    <ButtonComponent
                        textButton={textNew}
                        rounded={false}
                        onPressButton={() => onPressAction(DataTableActions.create, null)}
                        icon='pi pi-plus'
                        iconPos={ButtonIconPosition.right}
                        className='btn-secondary btn-icon'
                        container={{
                            borderRadius: 5
                        }}
                    />
                </div>
            )
        }
        return null
    }, [])

    const validateRenderAction = () => {
        let actions = {
            [DataTableActions.update]: hasAccessPermission(PermissionType.resource, NavigationPage.adminClinicalInstruments, AccessType.edit),
            [DataTableActions.delete]: hasAccessPermission(PermissionType.resource, NavigationPage.adminClinicalInstruments, AccessType.delete),
            [DataTableActions.view]: hasAccessPermission(PermissionType.resource, NavigationPage.adminClinicalInstruments, AccessType.consult),
        }
        return actions
    }

    const renderTable = useMemo(() => {
            return (
                <DataTableComponent
                    //loading={subscriptions?.loadingsRef?.current?.find}
                    data={[]}
                    headerRowFields={['code', 'name', 'category', 'use', 'reusable', 'sterilizable', 'dateAdq', 'dateExp', 'quantity', 'stock', 'status']}
                    headerRowLabels={['Code', 'Name', 'Category', 'Clinical Use', 'Reusable', 'Sterilizable', 'Date Acquisition', 'Date Expiration', 'Quantity', 'Stock', 'Status']}
                    classNameContainer='mainContainer'
                    className='unstyle-data-table'
                    onPressAction={onPressAction}
                    //renderBodyValue={renderBodyValue}
                    enableActions={true}
                    enableSearch={false}
                    title={'Instruments'}
                    renderHeader={renderFilters}
                    enableCreatedAt={false}
                    validateRenderAction={validateRenderAction}
                    container={{
                        padding: 0,
                        flex: 1
                    }}
                />
            );
        }, []);

    return {
        renderEndContent,
        renderTable,
        sidebar,
        renderForm
    }
}