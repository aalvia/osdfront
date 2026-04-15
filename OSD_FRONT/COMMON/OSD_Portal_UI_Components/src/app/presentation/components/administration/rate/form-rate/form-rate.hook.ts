import { consoleLog, PaymentController } from "library-generic";
import { useContext, useEffect, useRef, useState } from "react";
import { FieldValidationType, FormComponentPropsRef, IFormField, IInsertRateDataRequest, ResponseCodeDB, ToastActionId, TypeFormField } from "shared-types";
import { ToastContext } from "../../../../providers";
import { emit } from "../hooks/rate-event-emit.hook";

const toastId = ToastActionId.payment

export const UseFormRateHook = ({ props, callback }: { props: any; callback?: any }) => {
    const EMPTY_UUID = "00000000-0000-0000-0000-000000000000";
    const { hideToast, showToast } = useContext(ToastContext)
    const [codeAndName, setCodeAndName] = useState()
    const [askResponse, setAskResponse] = useState<any>()
    const [sendCodeAndName, setSendCodeAndName] = useState<any>()
    const formRef = useRef<FormComponentPropsRef>(null)

    useEffect(() => {
        const result = props.getDataList()
        const dataExit = props.existDataList()

        if (dataExit) {
            const resultFilter = result.map(({ idExternalEnterprise, name }) => ({
                code: idExternalEnterprise ?? EMPTY_UUID,
                name: name ?? 'Generic',
            }));

            setCodeAndName(resultFilter)

        }

    }, [props])

    useEffect(() => {
        if (codeAndName) {
            setFieldsRateForm(prevFields =>
                prevFields.map(field =>
                    field.field === 'client'
                        ? { ...field, extraData: { data: codeAndName } }
                        : field
                )
            );
        }
    }, [codeAndName]);
    const validateNumber = (auxInputField: IFormField) => {
        const min = 0;
        const max = 100;

        const value = auxInputField.value;

        // Verifica que sea número
        const isNumber = typeof value === 'number' && !isNaN(value);
        auxInputField.valid = isNumber;

        if (isNumber) {
            const digits = value.toString().replace('-', '').length; // contamos solo los dígitos

            auxInputField.valid =
                value >= min &&
                value <= max &&
                digits <= 3;

            auxInputField.hint = `Min: ${min}, Max: ${max}, Máximo 3 dígitos`;

            if (digits > 3) {
                auxInputField.valid = false;
                auxInputField.hint += ' (excede 3 dígitos)';
            }
        }

        return auxInputField;
    };


    const [fieldsRateForm, setFieldsRateForm] = useState<IFormField[]>([
        {
            field: 'client',
            label: 'Client:',
            type: TypeFormField.dropdown,
            value: null,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: false,
            active: true,
            config: {
                dropdown: {
                    enableFilter: true,
                },
                sizes: {
                    xs: 12,
                    sm: 6,
                    md: 4,
                    lg: 4,
                    xl: 4,
                    xxl: 4,
                    xxxl: 4
                },

            },

            extraData: { data: codeAndName ?? [] }

        },
        {
            field: 'name',
            label: 'Name:',
            hint: 'Name is required',
            type: TypeFormField.input,
            value: null,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: true,
            config: {
                sizes: {
                    xs: 12,
                    sm: 6,
                    md: 4,
                    lg: 4,
                    xl: 4,
                    xxl: 4,
                    xxxl: 4
                },

            },
        },
        {
            field: 'description',
            label: 'Description:',
            hint: 'Description is required',
            type: TypeFormField.input,
            value: null,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: true,
            config: {
                sizes: {
                    xs: 12,
                    sm: 6,
                    md: 4,
                    lg: 4,
                    xl: 4,
                    xxl: 4,
                    xxxl: 4
                },

            },

        },
        {
            field: 'costPerMobile',
            label: 'Cost Per Mobile:',
            hint: 'Cost Per Mobile is required',
            placeholder: '0.00',
            type: TypeFormField.input,
            value: null,
            validationType: FieldValidationType.decimal,
            dirty: false,
            valid: false,
            required: false,
            active: true,
            disabled: true,
            config: {
                input: {
                    isNumber: true,
                    maxFractionDigits: 2,
                    prefix: '$'
                },
                sizes: {
                    xs: 6,
                    sm: 3,
                    md: 3,
                    lg: 3,
                    xl: 3,
                    xxl: 3,
                    xxxl: 3
                },

            },


        },
        {
            field: 'costPerLocation',
            label: 'Cost Per Location:',
            hint: 'Cost Per Location is required',
            placeholder: '0.00',
            type: TypeFormField.input,
            value: null,
            validationType: FieldValidationType.decimal,
            dirty: false,
            valid: false,
            required: true,
            active: true,
            config: {
                input: {
                    isNumber: true,
                    maxFractionDigits: 2,
                    prefix: '$'
                },
                sizes: {
                    xs: 6,
                    sm: 3,
                    md: 3,
                    lg: 3,
                    xl: 3,
                    xxl: 3,
                    xxxl: 3
                },

            },
        },
        {
            field: 'costPerUser',
            label: 'Cost Per User:',
            placeholder: '0.00',
            hint: 'Cost Per User is required',
            type: TypeFormField.input,
            value: null,
            validationType: FieldValidationType.decimal,
            dirty: false,
            valid: false,
            required: false,
            active: true,
            disabled: true,
            config: {
                input: {
                    isNumber: true,
                    maxFractionDigits: 2,
                    prefix: '$'
                },
                sizes: {
                    xs: 6,
                    sm: 3,
                    md: 3,
                    lg: 3,
                    xl: 3,
                    xxl: 3,
                    xxxl: 3
                },

            },
        },
        {
            field: 'discount',
            label: 'Discount:',
            hint: 'Discount is required',
            type: TypeFormField.input,
            value: null,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: true,
            customValidation: validateNumber,
            size: 3,
            config: {
                input: {
                    isNumber: true,
                    suffix: '%',
                    maxLength: 3
                },
                sizes: {
                    xs: 6,
                    sm: 3,
                    md: 3,
                    lg: 3,
                    xl: 3,
                    xxl: 3,
                    xxxl: 3
                },

            },
        },
    ])

    const onResetForm = () => {
        const auxFields = formRef?.current?.onResetForm?.()
        setFieldsRateForm(auxFields)
    }

    const handlerSubmit = async () => {
        hideToast(toastId)
        const res = formRef?.current?.onPressSubmit?.()
        consoleLog('rateCreated', res)
        if (!res.valid) return;

        const { code, name } = res.data.client;
        setSendCodeAndName({ code, name });

        const sendData: IInsertRateDataRequest = {
            nameExternalEnterprise: res.data.client.name,
            idExternalEnterprise: res.data.client.code,
            ...res.data as IInsertRateDataRequest,
            costPerMobile: 0,
            costPerUser: 0,
        }
        consoleLog('sendData', sendData)
        const result = await PaymentController.insertRate(sendData)

        setAskResponse(result)
        formRef?.current?.onResetForm?.()
        showToast({ id: toastId, title: 'Create Rate', subtitle: result.message, resultCode: result.status })
    }

    useEffect(() => {
        if (askResponse && askResponse.status === ResponseCodeDB.success) {
            emit("emitRateIdExtE", sendCodeAndName);
            emit('sendIDToData', sendCodeAndName.code)
            callback?.()
        }
    }, [askResponse]);




    const onChangeField = (data: IFormField[]) => { setFieldsRateForm([...data]) }

    return { formRef, fieldsRateForm, handlerSubmit, onChangeField, onResetForm }


}