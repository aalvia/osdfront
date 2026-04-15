import { consoleLog, onCancelToken, readSessionStorage, SecurityController, writeSessionStorage } from "library-generic";
import { useContext, useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import {
    CreateMFARequest,
    FieldValidationType,
    FormComponentPropsRef,
    FormResult,
    GenericResponse,
    IFormField,
    MutationContext,
    ResponseCodeDB,
    SessionStorageKey,
    ToastActionId,
    TypeFormField,
    ValidateMFARequest
} from 'shared-types';
import { useLoadingData } from "../../../hooks";
import { DictionaryContext, ToastContext, UserContext } from "../../../providers";

enum Field {
    otp = 'codeMFA'
}

const toastId = ToastActionId.authenticationFactor

export const useAuthenticationFactorHook = (props: any = {}) => {

    const {
        onHandlerSubmit,
        action
    } = { ...props }

    const {
        state = {}
    } = useLocation()

    const {
        getLabelLanguage
    } = useContext(DictionaryContext)

    const {
        hideToast,
        showToast
    } = useContext(ToastContext)

    const {
        authToken
    } = useContext(UserContext)

    const {
        description,
        submitButton,
        title,
        otpPlaceholder,
        otpHint
    } = getLabelLanguage('authentication.authenticationFactor')

    const validateMFA = useLoadingData()
    const mfa = useLoadingData()
    const formRef = useRef<FormComponentPropsRef>(null)

    const [fields, setFields] = useState<IFormField[]>([
        {
            field: Field.otp,
            label: otpPlaceholder,
            placeholder: otpPlaceholder,
            type: TypeFormField.otp,
            value: '',
            hint: otpHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: true,
            config: {
                otp: {
                    length: 6,
                    onlyNumbers: false
                }
            }
        },
    ])
    const fieldsRef = useRef<any[]>([])
    fieldsRef.current = fields

    useEffect(() => {
        return () => {
            onCancelToken(MutationContext.createMFACode)
        }
    }, [])

    useEffect(() => {
        onCreateMFACode()
    }, [
        action
    ])

    const onCreateMFACode = async () => {
        if (state?.userToken || (onHandlerSubmit)) {
            mfa.onChangeLoading(
                true
            )
            let userToken = state?.userToken
            if (onHandlerSubmit) {
                userToken = readSessionStorage(SessionStorageKey.authToken) ?? ''
            }
            const body = {
                userToken
            } as CreateMFARequest
            const result: GenericResponse = await SecurityController.createMFACode(body)
            consoleLog('onCreateMFACode', result)
            mfa.setData(result)
            mfa.onChangeLoading(
                false
            )
            showToast({
                id: toastId,
                title,
                subtitle: result?.message,
                resultCode: result?.status
            })
        }
    };

    const onResetForm = () => {
        const auxFields = formRef?.current?.onResetForm?.()
        setFields(auxFields)
    }

    const handlerSubmit = async (data: FormResult) => {
        hideToast(toastId)
        if (data?.valid) {
            setFields([...data.raw])
            let userToken = state?.userToken
            if (onHandlerSubmit) {
                userToken = readSessionStorage(SessionStorageKey.authToken) ?? ''
            }
            const body = {
                ...data.data,
                userToken
            } as ValidateMFARequest
            validateMFA.onChangeLoading(
                true
            )
            const result: GenericResponse = await SecurityController.validateMFA(body)
            consoleLog('handlerSubmit', result, body)
            validateMFA.setData(result)
            validateMFA.onChangeLoading(
                false
            )
            const success = result.status === ResponseCodeDB.success
            onResetForm()
            if (success) {
                if (onHandlerSubmit) {
                    onHandlerSubmit(result)
                } else {
                    writeSessionStorage(SessionStorageKey.authToken, state?.userToken)
                    authToken.setData(state?.userToken)
                }
            } else {
                showToast({
                    id: toastId,
                    title,
                    subtitle: result?.message,
                    resultCode: result?.status
                })
            }
        }
    };

    const onChangeField = (data: IFormField[]) => {
        setFields([...data])
    }

    return {
        title,
        description,
        formRef,
        fieldsRef,
        submitButton,
        onChangeField,
        handlerSubmit,
        validateMFA,
        mfa
    }
}