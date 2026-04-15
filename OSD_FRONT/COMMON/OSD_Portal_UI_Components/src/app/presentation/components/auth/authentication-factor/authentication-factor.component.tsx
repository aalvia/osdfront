import React from 'react'
import { AuthenticationFactorStyles, useAuthenticationFactorHook } from ".";
import { FormComponent } from "../../ui";

export const AuthenticationFactorComponent = (props: Record<string, any>) => {

    const {
        title,
        description,
        formRef,
        fieldsRef,
        submitButton,
        onChangeField,
        handlerSubmit,
        validateMFA,
        mfa
    } = useAuthenticationFactorHook(props)

    return (
        <div className={`${AuthenticationFactorStyles.container}`}>
            <h1 className={AuthenticationFactorStyles.title}>{title}</h1>
            <p className={AuthenticationFactorStyles.description}>{description}</p>
            <FormComponent
                ref={formRef}
                fields={fieldsRef.current}
                handlerSubmitText={submitButton}
                onChangeField={onChangeField}
                handlerSubmit={handlerSubmit}
                loading={validateMFA?.loadingsRef?.current?.find}
                loadingView={mfa?.loadingsRef?.current?.find}
            />
        </div>
    );
}