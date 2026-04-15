import React, { forwardRef, useImperativeHandle } from 'react';
import { FormComponentProps, FormComponentPropsRef } from 'shared-types';
import { FormStyles, useFormHook } from '.';
import { LoadingComponent } from '../loading';

export const FormComponent = forwardRef((props: FormComponentProps, ref: React.MutableRefObject<FormComponentPropsRef>) => {

    const {
        className,
        loadingView,
        fieldsFormRef,
        isValidForm,
        getDataObject,
        getFormField,
        changeFormField,
        onResetForm,
        onPressSubmit,
        changeFields,
        renderForm,
        containerStyle
    } = useFormHook(props)

    useImperativeHandle(ref, () => ({
        getFormStatus: (changeStatus?: boolean) => {
            let valid = isValidForm
            if (changeStatus) changeFields()
            return valid
        },
        getFormData: () => getDataObject(),
        getFormFields: () => [...fieldsFormRef.current],
        getFormField: (field) => getFormField(field),
        changeFormField: (formField) => changeFormField(formField),
        onPressSubmit,
        onResetForm
    }))

    return (
        <div style={{ ...containerStyle }} className={`${FormStyles.container} ${className}`}>
            <LoadingComponent display={loadingView} />
            {renderForm}
        </div>
    )
})