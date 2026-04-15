import { useCallback, useContext, useEffect, useRef, useState } from 'react'
import { FieldValidationType, IFormField, InputOtpComponentProps, TypeInput } from 'shared-types'
import { getErrorMessageRegularExpression } from '../../../../../application'
import { DictionaryContext } from '../../../../providers'

export const useInputOtpHook = (props: InputOtpComponentProps) => {

    const {
        field,
        onChangeValue
    } = { ...props }

    const {
        getLabelLanguage
    } = useContext(DictionaryContext)

    const {
        config = {}
    } = {...field}

    const {
        otp
    } = config

    const {
        container = {},
        content = {},
        type = TypeInput.fill,
        length = 6,
        secured = true,
        onlyNumbers = true
    } = otp ? { ...otp } : {}

    const otpRef = useRef(null);

    const [inputOtp, setInputOtp] = useState<IFormField>(null)
    const inputOtpRef = useRef<IFormField>(null)
    inputOtpRef.current = inputOtp

    useEffect(() => {
        setInputOtp({ ...field })
    }, [
        field,
        field?.value,
        props
    ])

    const onChange = useCallback((e: any) => {
        let { value = '' } = e
        value = value?.substring?.(0, length)
        let auxInputOtp = { ...inputOtpRef.current }
        const valid = value?.length === length;
        auxInputOtp.value = value;
        auxInputOtp.dirty = true;
        auxInputOtp.valid = valid
        const auxValidationType = value ? auxInputOtp.validationType : FieldValidationType.none;
        auxInputOtp.hint = valid ? '' : getLabelLanguage(getErrorMessageRegularExpression(auxValidationType));
        if (auxInputOtp?.customValidation) {
            auxInputOtp = auxInputOtp.customValidation(auxInputOtp)
        }
        setInputOtp(auxInputOtp);
        onChangeValue?.({
            field: auxInputOtp,
            dirty: true
        })
    }, [
        inputOtpRef?.current
    ])

    return {
        otpRef,
        inputOtpRef,
        container,
        content,
        type,
        length,
        secured,
        onlyNumbers,
        onChange
    }
}