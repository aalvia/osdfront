import React, { useCallback, useContext, useEffect, useRef, useState } from "react";
import { onCancelToken } from "services/call-api.helper";
import { consoleLog } from "services/console-log.helper";
import { JournalController } from "services/journal.controller";
import { SecurityController } from "services/security.controller";
import {
    AssignAccountRequest,
    ButtonIconPosition,
    ClientData,
    ClientResponse,
    FieldValidationType,
    FormComponentPropsRef,
    GenericResponse,
    IFormField,
    MutationContext,
    QueryContext,
    ResponseCodeDB,
    ToastActionId,
    TypeFormField,
    TypeLoading
} from "shared-types";
import { ButtonComponent } from "ui_components/button.component";
import { DictionaryContext } from "ui_components/dictionary.provider";
import { FormComponent } from "ui_components/form.component";
import { getIndexField } from "ui_components/get-index-field.helper";
import { useLoadingData } from "ui_components/loading-data.hook";
import { ToastContext } from "ui_components/toast.provider";
import {
    AccountAssign,
    AccountNotMapContext
} from ".";
import { AccountMapContext } from "../context";

const toastId = ToastActionId.accountingMap

export const AssignAccountForm = () => {

    const {
        getLabelLanguage
    } = useContext(DictionaryContext)

    const {
        hideToast,
        showToast
    } = useContext(ToastContext)

    const {
        submitText,
        clientLabel,
        clientPlaceholder,
        clientHint,
        accountLabel,
        accountPlaceholder,
        accountHint
    } = getLabelLanguage('journal.accountingNotMap.assign.form')

    const {
        allAccounts,
        onGetAllActiveAccounts
    } = useContext(AccountNotMapContext)
    const {
        onGetClientsByPrefix,
        onGetAllAccountsMap
    } = useContext(AccountMapContext)

    const clientsData = useLoadingData<ClientResponse, ClientData>({ dataKey: 'data' });
    const createUpdateData = useLoadingData()
    const formRef = useRef<FormComponentPropsRef>(null)

    const [fields, setFields] = useState<IFormField[]>([
        {
            field: AccountAssign.client,
            label: clientLabel,
            placeholder: clientPlaceholder,
            type: TypeFormField.dropdown,
            value: null,
            hint: clientHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: true,
            config: {
                dropdown: {
                    enableFilter: true,
                },
                sizes: {
                    xs: 12,
                    sm: 12,
                    md: 4,
                    lg: 4,
                    xl: 4,
                    xxl: 4,
                    xxxl: 4
                }
            }
        },
        {
            field: AccountAssign.idAccount,
            label: accountLabel,
            placeholder: accountPlaceholder,
            type: TypeFormField.dropdown,
            value: null,
            hint: accountHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: true,
            config: {
                dropdown: {
                    enableFilter: true,
                },
                sizes: {
                    xs: 12,
                    sm: 12,
                    md: 8,
                    lg: 8,
                    xl: 8,
                    xxl: 8,
                    xxxl: 8
                }
            }
        }
    ])

    useEffect(() => {
        onGetAllActiveClients()
        onGetAllActiveAccounts()
        return () => {
            onCancelToken([
                QueryContext.getAllActiveClients,
                MutationContext.insertInitialAccountMap,
                QueryContext.getAllActiveAccounts
            ])
            onGetClientsByPrefix()
            onGetAllAccountsMap()
        }
    }, [])

    useEffect(() => {
        onFillDropdowns()
    }, [
        clientsData?.dataRef?.current?.data,
        allAccounts?.dataRef?.current?.data
    ])

    const onFillDropdowns = () => {
        let clientItems = []
        let accountItems = []
        const auxFields = [...fields]
        const indexClient = getIndexField(auxFields, AccountAssign.client)
        const indexAccount = getIndexField(auxFields, AccountAssign.idAccount)
        if (clientsData.existDataList()) {
            clientItems = clientsData.getDataList().map(item => ({
                code: item.idExternalEnterprise,
                name: item.name
            }))
        }

        if (allAccounts.existDataList()) {
            accountItems = allAccounts.getDataList().map(item => ({
                code: item.idAccount,
                name: item.oName,
                description: item.description
            }))
        }

        auxFields[indexClient].extraData = { data: clientItems }
        auxFields[indexAccount].extraData = { data: accountItems }
        setFields(auxFields)
    }

    const onGetAllActiveClients = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        clientsData.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const result = await SecurityController.getAllActiveClients()
        consoleLog('onGetAllActiveClients', result)
        clientsData.setData(result)
        clientsData.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
    }

    const onChangeField = (data: IFormField[]) => {
        setFields([...data])
    }

    const renderRightFieldAccountComponent = useCallback((formField: IFormField) => {
        if (formField.field === AccountAssign.idAccount) {
            return (
                <ButtonComponent
                    textButton="Save"
                    rounded={false}
                    onPressButton={handlerSubmit}
                    icon='pi pi-save'
                    iconPos={ButtonIconPosition.left}
                    className='btn-icon hidden sm:flex'
                    container={{
                        borderRadius: 5,
                        marginLeft: 20,
                        width: 150,
                        height: "fit-content"
                    }}
                    loading={createUpdateData?.loadingsRef?.current?.find}
                />
            )
        }
        return null;
    }, [
        createUpdateData?.loadingsRef?.current?.find
    ])

    const handlerSubmit = async () => {
        const data = formRef?.current?.onPressSubmit?.()
        hideToast(toastId)
        if (data?.valid) {
            createUpdateData.onChangeLoading(true);
            setFields([...data.raw]);
            const body: AssignAccountRequest = {
                idExternalEnterprise: data?.data[AccountAssign.client]?.code,
                idAccount: data?.data[AccountAssign.idAccount]?.code
            }
            const result: GenericResponse = await JournalController.insertInitialAccountMap(body)
            consoleLog('handlerSubmit', result, body)
            const success = result.status === ResponseCodeDB.success
            if (success) {
                formRef?.current?.onResetForm?.()
            }
            createUpdateData.setData(result)
            createUpdateData.onChangeLoading(false)
            showToast({
                id: toastId,
                title: "Assign Account",
                subtitle: result?.message,
                resultCode: result?.status
            })
        }
    }

    return (
        <div className="grid">
            <div className="col-12 lg:col-12 p-0">
                <FormComponent
                    ref={formRef}
                    fields={fields}
                    handlerSubmitText={submitText}
                    containerStyle={{ padding: 0 }}
                    renderBottomSubmitForm={() => <></>}
                    onChangeField={onChangeField}
                    loading={createUpdateData?.loadingsRef?.current?.find}
                    renderRightFieldComponent={renderRightFieldAccountComponent}
                />
            </div>
            <div className="col-12 p-1 flex block sm:hidden">
                <ButtonComponent
                    textButton="Save"
                    rounded={false}
                    onPressButton={handlerSubmit}
                    icon='pi pi-save'
                    iconPos={ButtonIconPosition.left}
                    className='btn-icon w-full'
                    container={{
                        borderRadius: 5
                    }}
                    loading={createUpdateData?.loadingsRef?.current?.find}
                />
            </div>
        </div>
    )
}