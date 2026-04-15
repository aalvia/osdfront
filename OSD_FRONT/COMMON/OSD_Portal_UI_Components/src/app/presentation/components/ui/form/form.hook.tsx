import { Fieldset } from 'primereact/fieldset';
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Col, Container, Row } from 'react-grid-system';
import { ButtonType, ButtonTypeEvent, ElementIteration, FieldsetForm, FormComponentProps, IFormField } from 'shared-types';
import { FormStyles } from '.';
import {
    changeStatusForm,
    getDataObjectForm,
    getFieldsetForm,
    getFieldsetGroup,
    getIndexField,
    getStatusForm,
    handlerSubmitForm,
    resetForm,
} from '../../../../application';
import { ButtonComponent } from '../buttons';
import { FormFieldComponent } from './form-field';

export const useFormHook = (props: FormComponentProps) => {
    const {
        fields,
        handlerSubmit,
        handlerSubmitText,
        handlerSubmitIcon,
        renderBottomSubmitForm,
        renderTopFieldComponent,
        renderBottomFieldComponent,
        renderLeftFieldComponent,
        renderRightFieldComponent,
        renderCustomGroupHeader,
        customFieldComponent,
        fieldContentStyle,
        colStyles = {},
        rowStyles = {},
        handlerSubmitStyles = {},
        tintColor,
        loading,
        handlerSubmitSize,
        handlerSubmitBorderRadius,
        handlerSubmitTextColor,
        handlerSubmitFontFamily,
        handlerSubmitButtonType,
        handlerSubmitRowStyles = {},
        handlerSubmitColStyles = {},
        handlerSubmitColClassnames = '',
        classNameFieldSet = '',
        handlerSubmitContainer = {},
        containerStyle = {},
        submitButtonClassName = {},
        fieldsetStyles = {},
        groupContainerStyle = {},
        groupContentStyle = {},
        groupContentClassname = 'shadowContent',
        className = '',
        mapOnlyActiveFields = false,
        renderHeaderForm,
        renderFooterForm,
        loadingView,
        onChangeField,
        disabled,
        renderCustomLabel,
    } = { ...props };

    const [fieldsForm, setFieldsForm] = useState<IFormField[]>([]);
    const fieldsFormRef = useRef<IFormField[]>([]);
    fieldsFormRef.current = fieldsForm;

    const [loadingForm, setLoadingForm] = useState(false);
    const loadingFormRef = useRef(false);
    loadingFormRef.current = loadingForm;

    useEffect(() => {
        setLoadingForm(!!loading);
    }, [loading]);

    useEffect(() => {
        setFieldsForm([...fields]);
    }, [fields]);

    const isValidForm = useMemo(() => getStatusForm(fieldsFormRef?.current), [fieldsFormRef?.current]);
    const changeFields = useCallback(() => changeStatusForm(fieldsFormRef?.current), [fieldsFormRef?.current]);
    const getDataObject = useCallback(() => getDataObjectForm(fieldsFormRef?.current), [fieldsFormRef.current]);
    const onResetForm = useCallback(
        (clearExtraData = false) => resetForm(fieldsFormRef?.current, clearExtraData),
        [fieldsFormRef?.current]
    );
    const onPressSubmit = useCallback(
        (event?: any) => {
            event?.preventDefault?.();
            if (disabled || loadingFormRef?.current || loadingView) return null;
            const auxData = handlerSubmitForm(fieldsFormRef?.current, mapOnlyActiveFields);
            if (!auxData?.valid) setFieldsForm(auxData.raw);
            handlerSubmit?.(auxData);
            return auxData;
        },
        [fieldsFormRef?.current, disabled, loadingFormRef?.current, loadingView, mapOnlyActiveFields, handlerSubmit]
    );

    const onFieldChanged = (data: IFormField[], extraData?: Record<string, any>, moreData?: Record<string, any>) => {
        setFieldsForm(data);
        onChangeField?.(data, extraData, moreData);
    };

    const submitText = useMemo(() => {
        let label = 'Save';
        if (handlerSubmitText?.trim?.()?.length > 0) {
            label = handlerSubmitText;
        }
        return label;
    }, [handlerSubmitText]);

    const valuesRenderForm = useMemo(() => {
        const buttonType: ButtonType =
            handlerSubmitButtonType?.trim?.()?.length > 0 ? handlerSubmitButtonType : ButtonType.outlineFill;
        return {
            buttonType,
        };
    }, [
        handlerSubmitSize,
        handlerSubmitBorderRadius,
        tintColor,
        handlerSubmitTextColor,
        handlerSubmitFontFamily,
        handlerSubmitButtonType,
        fieldsFormRef?.current,
    ]);

    const renderBottomButton = useMemo(() => {
        const { buttonType } = valuesRenderForm;

        if (renderBottomSubmitForm) {
            return renderBottomSubmitForm(fieldsFormRef?.current);
        }

        return (
            <Container style={{ marginLeft: null, marginRight: null, ...handlerSubmitContainer }}>
                <Row style={{ ...handlerSubmitRowStyles }} className={handlerSubmitColClassnames}>
                    <Col
                        style={{ padding: 0, ...handlerSubmitColStyles }}
                        sm={12}
                        lg={12}
                        md={12}
                        xl={12}
                        xs={12}
                        xxl={12}
                        xxxl={12}
                    >
                        <ButtonComponent
                            keyButton="renderBottomButton"
                            textButton={submitText}
                            onPressButton={onPressSubmit}
                            loading={loadingFormRef.current}
                            container={{
                                width: '100%',
                                marginTop: 5,
                                paddingTop: 10,
                                paddingBottom: 10,
                                ...handlerSubmitStyles,
                            }}
                            buttonType={buttonType}
                            iconProperties={handlerSubmitIcon}
                            textButtonStyles={{
                                fontSize: 16,
                            }}
                            type={ButtonTypeEvent.submit}
                            disable={disabled || loadingFormRef?.current || loadingView}
                            className={submitButtonClassName}
                        />
                    </Col>
                </Row>
            </Container>
        );
    }, [
        fieldsFormRef?.current,
        loadingFormRef?.current,
        handlerSubmitContainer,
        handlerSubmitRowStyles,
        handlerSubmitColStyles,
        handlerSubmitStyles,
        disabled,
        loadingView,
        renderBottomSubmitForm,
    ]);

    const getFormField = useCallback(
        (field: string) => {
            let data = null;
            if (fieldsFormRef?.current?.some?.((fieldForm) => fieldForm?.field === field)) {
                const indexField = getIndexField(fieldsFormRef?.current, field) as number;
                data = { ...fieldsFormRef.current[indexField] };
            }
            return data;
        },
        [fieldsFormRef.current]
    );

    const changeFormField = useCallback(
        (formField: IFormField) => {
            let auxFieldsForm = [...fieldsFormRef.current];
            if (fieldsFormRef?.current?.some?.((fieldForm) => fieldForm?.field === formField?.field)) {
                const indexField = getIndexField(auxFieldsForm, formField?.field) as number;
                auxFieldsForm[indexField] = { ...formField };
                setFieldsForm(auxFieldsForm);
            }
        },
        [fieldsFormRef?.current]
    );

    const renderFields = (items: IFormField[]) => {
        const sizes = items.map((field) => field?.size ?? 12);
        return (
            <Container
                style={{
                    flexDirection: 'column',
                    maxWidth: 'none',
                    marginLeft: null,
                    marginRight: null,
                    ...handlerSubmitContainer,
                }}
            >
                <Row style={{ ...handlerSubmitRowStyles, ...rowStyles }}>
                    {items.map((field, indexField) =>
                        field?.active ? (
                            <Col
                                className={FormStyles.column}
                                key={`useForm_${field.field}_${indexField + 1}`}
                                style={{
                                    ...colStyles,
                                }}
                                sm={sizes[indexField]}
                                lg={sizes[indexField]}
                                md={sizes[indexField]}
                                xl={sizes[indexField]}
                                xs={sizes[indexField]}
                                xxl={sizes[indexField]}
                                xxxl={sizes[indexField]}
                                {...field?.config?.sizes}
                            >
                                <FormFieldComponent
                                    field={{
                                        ...field,
                                        disabled: disabled || loadingFormRef?.current || loadingView || field?.disabled,
                                    }}
                                    form={fieldsFormRef?.current}
                                    onChangeField={onFieldChanged}
                                    fieldContentStyle={fieldContentStyle}
                                    renderTopFieldComponent={renderTopFieldComponent}
                                    renderRightFieldComponent={renderRightFieldComponent}
                                    renderLeftFieldComponent={renderLeftFieldComponent}
                                    renderBottomFieldComponent={renderBottomFieldComponent}
                                    customFieldComponent={customFieldComponent}
                                    renderCustomLabel={renderCustomLabel}
                                    loading={loadingFormRef?.current || loadingView}
                                />
                            </Col>
                        ) : null
                    )}
                </Row>
            </Container>
        );
    };

    const renderFormWithFieldset = (fieldset: FieldsetForm[]) => {
        return (
            <div
                style={{
                    display: 'flex',
                    flexDirection: 'column',
                    flex: 1,
                }}
            >
                {fieldset.map((item) => {
                    const formItems = fieldsFormRef.current.filter((field) => field.fieldset?.code === item.code);
                    return (
                        <div
                            style={{
                                flex: 1,
                            }}
                            key={item.code}
                        >
                            <Fieldset
                                legend={item.name}
                                className={`${classNameFieldSet}`}
                                style={{ ...fieldsetStyles }}
                                collapsed
                            >
                                {renderFields(formItems)}
                            </Fieldset>
                        </div>
                    );
                })}
            </div>
        );
    };

    const renderFormGroup = (group: ElementIteration[]) => {
        return (
            <div
                style={{
                    display: 'flex',
                    flexDirection: 'column',
                    flex: 1,
                    ...groupContainerStyle,
                }}
            >
                {group.map((item) => {
                    const formItems = fieldsFormRef.current.filter((field) => field.group?.code === item.code);
                    return (
                        <div
                            className={groupContentClassname}
                            style={{
                                flex: 1,
                                marginBottom: 20,
                                ...groupContentStyle,
                            }}
                            key={item.code}
                        >
                            {renderCustomGroupHeader?.(item)}
                            {renderFields(formItems)}
                        </div>
                    );
                })}
            </div>
        );
    };

    const renderValidation = () => {
        let auxFields = [...fieldsFormRef.current];
        const fieldset = getFieldsetForm([...fieldsFormRef.current].filter((field) => field?.fieldset?.code));
        const group = getFieldsetGroup([...fieldsFormRef.current].filter((field) => field?.group?.code));
        auxFields = auxFields.filter((field) => field?.active && !field?.fieldset?.code && !field?.group?.code);
        switch (true) {
            case fieldset.length > 0:
                return (
                    <>
                        {renderFields(auxFields)}
                        {renderFormWithFieldset(fieldset)}
                    </>
                );
            case group.length > 0:
                return (
                    <>
                        {renderFields(auxFields)}
                        {renderFormGroup(group)}
                    </>
                );
            default:
                return renderFields(auxFields);
        }
    };

    const renderForm = useMemo(() => {
        if (fieldsFormRef?.current?.length > 0) {
            return (
                <form
                    style={{
                        display: 'flex',
                        flexDirection: 'column',
                        flexGrow: 1,
                    }}
                    onSubmit={onPressSubmit}
                >
                    {renderHeaderForm?.()}
                    {renderValidation()}
                    {renderFooterForm?.()}
                    {renderBottomButton}
                </form>
            );
        }
        return null;
    }, [
        loading,
        loadingView,
        fieldContentStyle,
        fieldsFormRef?.current,
        loadingFormRef?.current,
        handlerSubmitContainer,
        handlerSubmitRowStyles,
        handlerSubmitColStyles,
        handlerSubmitStyles,
        renderHeaderForm,
        renderFooterForm,
        renderTopFieldComponent,
        renderRightFieldComponent,
        renderLeftFieldComponent,
        renderBottomFieldComponent,
        customFieldComponent,
        onChangeField,
    ]);

    return {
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
        renderBottomButton,
        containerStyle,
        renderHeaderForm,
        renderFooterForm,
    };
};
