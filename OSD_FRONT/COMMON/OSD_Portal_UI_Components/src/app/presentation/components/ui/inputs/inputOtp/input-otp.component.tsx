import { InputOtp } from 'primereact/inputotp';
import React from 'react';
import { InputOtpComponentProps } from 'shared-types';
import { InputOtpStyles, useInputOtpHook } from '.';

export const InputOtpComponent = (props: InputOtpComponentProps) => {

    const {
        otpRef,
        inputOtpRef,
        container,
        content,
        type,
        length,
        secured,
        onlyNumbers,
        onChange
    } = useInputOtpHook(props)

    return (
        <div  className={InputOtpStyles.container} style={{...container}}>
            <InputOtp
                ref={otpRef}
                id={inputOtpRef?.current?.field}
                type="text"
                name={inputOtpRef?.current?.field}
                placeholder={inputOtpRef?.current?.placeholder}
                value={inputOtpRef?.current?.value}
                className={`p-inputOtp-sm ${InputOtpStyles.inputOtp}`}
                variant={type}
                onChange={onChange}
                style={{...content}}
                length={length}
                mask={secured}
                integerOnly={onlyNumbers}
                disabled={inputOtpRef?.current?.disabled}
                
            />
        </div>
    );
}