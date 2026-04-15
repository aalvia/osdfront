import React, { useCallback, useContext, useEffect, useRef, useState } from "react";
import { onCancelToken } from "services/call-api.helper";
import { consoleLog } from "services/console-log.helper";
import { JournalController } from "services/journal.controller";
import { ButtonIconPosition, CreateUpdateAccountNotMapRequest, FieldValidationType, FormComponentPropsRef, GenericResponse, IFormField, MutationContext, ResponseCodeDB, ToastActionId, TypeFormField } from "shared-types";
import { ButtonComponent } from "ui_components/button.component";
import { DictionaryContext } from "ui_components/dictionary.provider";
import { FormComponent } from "ui_components/form.component";
import { useLoadingData } from "ui_components/loading-data.hook";
import { ToastContext } from "ui_components/toast.provider";
import { AccountField, AccountNotMapContext } from ".";

const toastId = ToastActionId.accountingMap

export const AccountForm = () => {

    const {
        getLabelLanguage
    } = useContext(DictionaryContext)

    const {
        hideToast,
        showToast
    } = useContext(ToastContext)

    const {
        onGetAllAccountsWithFilter,
        onGetAllActiveAccounts
    } = useContext(AccountNotMapContext)

    const {
        submitText,
        oNameLabel,
        oNamePlaceholder,
        oNameHint,
        descriptionLabel,
        descriptionPlaceholder,
        descriptionHint,
    } = getLabelLanguage('journal.accountingNotMap.form')

    const createUpdateData = useLoadingData()
    const formRef = useRef<FormComponentPropsRef>(null)

    const [fields, setFields] = useState<IFormField[]>([
        {
            field: AccountField.oName,
            label: oNameLabel,
            placeholder: oNamePlaceholder,
            type: TypeFormField.input,
            value: '',
            hint: oNameHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: true,
            config: {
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
            field: AccountField.description,
            label: descriptionLabel,
            placeholder: descriptionPlaceholder,
            type: TypeFormField.input,
            value: '',
            hint: descriptionHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: true,
            config: {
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
        return () => {
            onCancelToken(MutationContext.insertAccountNotMap)
        }
    }, [])

    const onChangeField = (data: IFormField[]) => {
        setFields([...data])
    }

    const renderRightFieldAccountComponent = useCallback((formField: IFormField) => {
        if (formField.field === AccountField.description) {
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
            const body: CreateUpdateAccountNotMapRequest = {
                ...data?.data
            }
            const result: GenericResponse = await JournalController.insertAccountNotMap(body)
            consoleLog('handlerSubmit', result, body)
            const success = result.status === ResponseCodeDB.success
            if (success) {
                formRef?.current?.onResetForm?.()
                onGetAllAccountsWithFilter(false)
                onGetAllActiveAccounts(false)
            }
            createUpdateData.setData(result)
            createUpdateData.onChangeLoading(false)
            showToast({
                id: toastId,
                title: "Create Account",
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