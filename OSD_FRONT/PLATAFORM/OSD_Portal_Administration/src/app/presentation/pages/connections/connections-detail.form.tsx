import _ from "lodash";
import React, { useContext, useEffect, useMemo, useRef, useState } from "react";
import { CatalogController } from "services/catalog.controller";
import { onCancelGetAllIntegrationProviderFields, onCancelGetCatalogData } from "services/catalog.use-cases";
import { ConnectionController } from "services/connection.controller";
import {
    onCancelCreateUpdateConnectionDetail,
    onCancelGetConnectionDetailById,
    onCancelGetProviderLocationById
} from "services/connection.use-cases";
import { consoleLog } from "services/console-log.helper";
import {
    CreateUpdateLocationConnectionDetailRequest,
    DataTableActions,
    DataTableConnectionAction,
    DynamicFieldType,
    FormComponentPropsRef,
    FormResult,
    IFormField,
    IntegrationProviderFieldData,
    IntegrationProviderFieldRequest,
    IntegrationProviderFieldResponse,
    LocationConnectionDetailData,
    LocationConnectionDetailRequest,
    LocationConnectionDetailResponse,
    ProviderLocationData,
    ResponseCodeDB,
    ToastActionId,
    TypeFormField,
    TypeLoading
} from "shared-types";
import { stringToDate } from "ui_components/date-format.helper";
import { DictionaryContext } from "ui_components/dictionary.provider";
import { FormComponent } from "ui_components/form.component";
import { mapFieldConfig } from "ui_components/form.helper";
import { useLoadingData } from "ui_components/loading-data.hook";
import { useSidebarContentHook } from "ui_components/sidebar-content.hook";
import { ToastContext } from "ui_components/toast.provider";
import { ConnectionField } from '.';

const toastId = ToastActionId.clients

const originalFields = [
    ConnectionField.connectionType,
    ConnectionField.connection,
    ConnectionField.integration
]

export const useConnectionDetailFormHook = (props: Record<string, any>) => {

    const {
        sidebarActionRef,
        itemSelectedRef,
        setSidebarAction,
        setItemSelected,
        callBack
    } = { ...props }

    const {
        getLabelLanguage
    } = useContext(DictionaryContext)

    const {
        titleView,
        titleDetailCreate,
        titleDetailUpdate,
        submitButtonCreate,
        submitButtonUpdate
    } = getLabelLanguage('administration.connections.form')

    const {
        hideToast,
        showToast
    } = useContext(ToastContext)

    const findData = useLoadingData<LocationConnectionDetailResponse, LocationConnectionDetailData>({ dataKey: 'data' })
    const integrationProviderFieldData = useLoadingData<IntegrationProviderFieldResponse, IntegrationProviderFieldData>({ dataKey: 'data' })
    const submitData = useLoadingData()
    const loadingData = useLoadingData()

    const dynamicFields = useMemo(() => {
        return findData?.dataRef?.current?.data?.credentials?.length > 0 ? [...findData.dataRef.current.data.credentials] : []
    }, [
        findData?.dataRef?.current?.data
    ])

    const itemSelected: ProviderLocationData = useMemo(() => {
        return itemSelectedRef?.current?.idLocation ? { ...itemSelectedRef.current } : null
    }, [
        itemSelectedRef?.current
    ])

    const sidebarAction: DataTableConnectionAction = useMemo(() => {
        return sidebarActionRef?.current
    }, [
        sidebarActionRef?.current
    ])

    const formDetailRef = useRef<FormComponentPropsRef>(null)

    const [fieldsDetail, setFieldsDetail] = useState<IFormField[]>([])
    const fieldsDetailRef = useRef<IFormField[]>([])
    fieldsDetailRef.current = fieldsDetail

    useEffect(() => {
        onChangeActionSidebar()
    }, [
        sidebarAction
    ])

    useEffect(() => {
        onGetData()
        return () => {
            onCancelGetProviderLocationById()
            onCancelGetCatalogData()
            onCancelGetAllIntegrationProviderFields()
        }
    }, [
        itemSelected,
        sidebarAction
    ])

    useEffect(() => {
        onFillAdditionalFields()
    }, [
        integrationProviderFieldData?.dataRef?.current?.data
    ]);

    const connectionData = useMemo(() => findData?.dataRef?.current?.data, [findData?.dataRef?.current?.data])

    const fetchData = useMemo(() => {
        if (!sidebarAction) return false
        if (sidebarAction === DataTableActions.delete as any) return false
        const fillForms = [
            DataTableConnectionAction.viewDetail,
            DataTableConnectionAction.createDetail,
            DataTableConnectionAction.updateDetail,
        ]
        if (!fillForms.some(i => i === sidebarAction)) return false
        return true
    }, [
        sidebarAction
    ])

    useEffect(() => {
        onFillFields()
    }, [
        connectionData
    ])

    const onGetData = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        if (!sidebarAction) return false
        if (sidebarAction === DataTableActions.delete as any) return null
        loadingData.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        await onGetAllIntegrationProviderFields()
        await onGetConnectionDetailById();
        loadingData.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
    }

    const onGetAllIntegrationProviderFields = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        const fillForms = [
            DataTableConnectionAction.viewDetail,
            DataTableConnectionAction.createDetail,
            DataTableConnectionAction.updateDetail,
        ]
        if (!fillForms.some(i => i === sidebarAction as any)) return null
        integrationProviderFieldData.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const body: IntegrationProviderFieldRequest = {
            idProvider: itemSelected?.idProvider,
            type: DynamicFieldType.connection
        }
        const result = await CatalogController.getAllIntegrationProviderFields(body)
        integrationProviderFieldData.setData(result)
        integrationProviderFieldData.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
        if (result?.status !== ResponseCodeDB.success) {
            showToast({
                id: toastId,
                title: titleView,
                subtitle: result?.message,
                resultCode: result?.status
            })
        }
    }

    const onGetConnectionDetailById = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        const fillForms = [
            DataTableConnectionAction.viewDetail,
            DataTableConnectionAction.updateDetail,
        ]
        if (!fillForms.some(i => i === sidebarAction as any)) return null
        findData.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const body: LocationConnectionDetailRequest = {
            idProviderLocation: itemSelected?.idProviderLocation
        }
        const result = await ConnectionController.getConnectionDetailById(body)
        consoleLog('onGetConnectionDetailById', result, body)
        findData.setData(result)
        findData.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
    }

    const onCloseSidebar = () => {
        findData.setData(null)
        submitData.setData(null)
        onCancelCreateUpdateConnectionDetail()
        onCancelGetConnectionDetailById()
        onCancelGetAllIntegrationProviderFields()
        setSidebarAction(null)
        setItemSelected(null)
        setFieldsDetail([])
    }

    const sidebarConnectionDetail = useSidebarContentHook({
        onClose: onCloseSidebar
    })

    const onChangeActionSidebar = () => {
        switch (sidebarAction) {
            case DataTableConnectionAction.createDetail:
                sidebarConnectionDetail.onChangeDisplay(true, {
                    title: titleDetailCreate
                })
                break;
            case DataTableConnectionAction.updateDetail:
                sidebarConnectionDetail.onChangeDisplay(true, {
                    title: titleDetailUpdate
                })
                break;
            case DataTableConnectionAction.viewDetail:
                sidebarConnectionDetail.onChangeDisplay(true, {
                    title: titleView
                })
                break;
            default:
                break;
        }
    }

    const onFillAdditionalFields = () => {
        if (integrationProviderFieldData.existDataList()) {
            let auxFields = [...fieldsDetailRef.current]
            const additionalFields = mapFieldConfig(integrationProviderFieldData.getDataList())
            const aux: any = additionalFields.map(field => ({
                ...field,
                active: true,
            }))
            auxFields = auxFields.concat(aux)
            setFieldsDetail(auxFields)
        }
    }

    const onFillFields = () => {
        if (!fetchData) return null
        const auxFields = [...fieldsDetailRef.current]
        if (auxFields.length > 0) {
            let cloneData = {}
            if (dynamicFields?.length) {
                Object.assign(cloneData, _.fromPairs(dynamicFields.map(({ key, value }) => [key, value])));
            }
            auxFields.forEach(field => {
                let value: any;
                switch (field.type) {
                    case TypeFormField.dropdown:
                        value = field.extraData?.data?.find(item => item?.code === cloneData[field.field]);
                        break;
                    case TypeFormField.checkBox:
                        value = cloneData[field.field] ? field.extraData?.data ?? [] : [];
                        break;
                    case TypeFormField.multiselect:
                        value = field.extraData?.data?.filter(item => item?.code === cloneData[field.field]) ?? [];
                        break;
                    case TypeFormField.calendar:
                        field.value = cloneData?.[field.field] ? stringToDate(cloneData[field.field], 'YYYY-MM-DD') : ''
                        break;
                    default:
                        value = cloneData[field.field];
                }
                field.value = value;
                field.valid = Array.isArray(value) ? value.length > 0 : Boolean(value?.code ?? value);
                field.dirty = field.valid;
            });
            setFieldsDetail(auxFields)
        }

    }

    const onChangeField = (data: IFormField[]) => {
        setFieldsDetail([...data])
    }

    const getCredentialsRequest = (fields: IFormField[]) => {
        return [...fields].filter(field => !originalFields.some(i => i === field.field)).map(field => {
            let credential = {
                key: field.field,
                name: field.label,
                value: null,
                type: field.type
            }
            switch (field.type) {
                case TypeFormField.dropdown:
                    credential.value = field?.value?.code
                    break;
                case TypeFormField.checkBox:
                    credential.value = field?.value?.length > 0
                    break;
                case TypeFormField.multiselect:
                    credential.value = field?.value?.length > 0 ? field?.value.map(i => i.code) : []
                    break;
                default:
                    credential.value = field?.value
                    break;
            }
            return credential
        })
    }

    const handlerSubmit = async (data: FormResult) => {
        hideToast(toastId)
        if (data?.valid) {
            submitData.onChangeLoading(true)
            setFieldsDetail([...data.raw])
            const body: CreateUpdateLocationConnectionDetailRequest = {
                idProviderLocation: itemSelected?.idProviderLocation,
                idProviderLocationDetail: connectionData?.idProviderLocationDetail,
                credentials: getCredentialsRequest(data.raw)
            }
            const result = await ConnectionController.createUpdateConnectionDetail(body)
            consoleLog('handlerSubmit', result, body)
            const success = result.status === ResponseCodeDB.success
            if (success) {
                sidebarConnectionDetail.onChangeDisplay(false)
                callBack?.()
            }
            submitData.onChangeLoading(false)
            showToast({
                id: toastId,
                title: titleDetailCreate,
                subtitle: result?.message,
                resultCode: result?.status
            })
        }
    };

    const renderConnectionDetailForm = useMemo(() => {
        let textSubmit: string = null
        switch (sidebarAction) {
            case DataTableConnectionAction.createDetail:
                textSubmit = submitButtonCreate
                break;
            case DataTableConnectionAction.updateDetail:
                textSubmit = submitButtonUpdate
                break;
            default:
                break;
        }
        return (
            <FormComponent
                ref={formDetailRef}
                fields={fieldsDetailRef.current}
                handlerSubmitText={textSubmit}
                containerStyle={{ padding: '10%' }}
                handlerSubmit={(data) => handlerSubmit(data)}
                renderBottomSubmitForm={sidebarAction === DataTableConnectionAction.viewDetail ? () => <></> : null}
                onChangeField={onChangeField}
                loading={submitData?.loadingsRef?.current?.find}
                loadingView={
                    loadingData?.loadingsRef?.current?.find
                }
                disabled={sidebarAction === DataTableConnectionAction.viewDetail}
            />
        )
    }, [
        fieldsDetailRef?.current,
        sidebarAction,
        submitData?.loadingsRef?.current?.find,
        loadingData?.loadingsRef?.current?.find,
        connectionData
    ])

    return {
        sidebarConnectionDetail,
        renderConnectionDetailForm
    }
}