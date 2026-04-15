import _ from "lodash";
import cloneDeep from 'lodash/cloneDeep';
import { Accordion, AccordionTab } from 'primereact/accordion';
import React, { useCallback, useContext, useEffect, useMemo, useState } from "react";
import {
    ButtonIconPosition,
    DynamicFieldsComponentProps,
    FieldValidationType,
    IconFamily,
    IFormField,
    PaletteColors,
    ResponseCodeDB,
    ToastActionId,
    TypeFormField
} from "shared-types";
import { DynamicField } from '.';
import { getIndexField, hasDuplicateField } from '../../../../application';
import { colors } from "../../../../domain";
import { useAlertConfirmHook } from "../../../hooks";
import { DictionaryContext, ToastContext } from '../../../providers';
import { ButtonComponent } from "../buttons";
import { FormFieldComponent } from "../form";
import { IconComponent } from "../icon";
import { CreateFieldComponent } from "./create-field.component";

enum Field {
    embedded = 'embedded'
}

const toastId = ToastActionId.dynamicFields

export const useDynamicFieldsHook = (props: DynamicFieldsComponentProps) => {
    const {
        field,
        onChangeValue,
        loading
    } = { ...props }

    const {
        hideToast,
        showToast
    } = useContext(ToastContext)

    const {
        getLabelLanguage
    } = useContext(DictionaryContext)

    const {
        createField,
        updateField
    } = getLabelLanguage('uiComponents.fields')

    const [dynamicField, setDynamicField] = useState<IFormField>({
        ...field
    })
    const [embedded, setEmbedded] = useState<IFormField>({
        field: Field.embedded,
        type: TypeFormField.checkBox,
        value: [],
        hint: '',
        validationType: FieldValidationType.none,
        dirty: false,
        valid: false,
        required: false,
        active: false,
        config: {
            radio: {
                containerStyle: {
                    marginLeft: 12,
                    marginRight: 12
                }
            }
        },
        extraData: {
            data: [
                { name: 'It is an embedded form', code: Field.embedded }
            ]
        }
    })
    const alertField = useAlertConfirmHook({});

    useEffect(() => {
        let auxDynamic = { ...dynamicField }
        auxDynamic.value = _.unionBy(field?.value ?? [], auxDynamic.value ?? [], DynamicField.field);
        let auxField = _.assign({}, auxDynamic, { ...field });
        setDynamicField(auxField)
    }, [
        field,
        field?.value,
        field?.extraData?.data
    ]);

    useEffect(() => {
        onChangeEmbedded()
    }, [
        dynamicField?.extraData?.embedded,
        loading
    ]);

    const isEmbedded = useMemo(() => dynamicField?.extraData?.embedded, [dynamicField])

    const onChangeEmbedded = () => {
        const auxEmbedded = { ...embedded }
        auxEmbedded.value = dynamicField?.extraData?.embedded ? auxEmbedded.extraData.data : []
        auxEmbedded.disabled = loading
        setEmbedded(auxEmbedded)
    }

    const handlerCreateUpdateField = (data: IFormField, fieldForm?: IFormField) => {
        hideToast(toastId)
        const auxField = { ...dynamicField }
        const clone: IFormField[] = cloneDeep(dynamicField.value)
        if (
            hasDuplicateField<IFormField>(
                clone,
                data,
                i => i.field,
                i => i?.extraData?.id
            )
        ) {
            showToast({
                id: toastId,
                title: fieldForm ? updateField : createField,
                subtitle: `Field name ${data.field} is already exist`,
                resultCode: ResponseCodeDB.warning
            })
            return null
        }
        if (fieldForm?.field) {
            const indexField = getIndexField(auxField.value, fieldForm.field) as number
            auxField.value[indexField] = data
        } else {
            auxField.value?.push?.(data)
        }
        auxField.valid = true;
        onChangeValue?.(auxField)
        setDynamicField(auxField)
        alertField.onChangeDisplay(false);
    }

    const onNewField = () => {
        const tint = colors.warning as PaletteColors
        alertField.onChangeDisplay(true, {
            title: createField,
            message: <CreateFieldComponent onAddField={handlerCreateUpdateField} />,
            color: tint,
            extraData: {
                colorClassName: 'warning',
                enableConfirm: false,
                enableCancel: false,
                enableClose: true
            }
        });
    }

    const onRemoveField = (fieldForm: IFormField) => {
        const auxField = { ...dynamicField }
        const newItems = auxField.value?.filter(item => item.field !== fieldForm.field);
        auxField.value = newItems
        if (newItems?.length > 0) {
            auxField.valid = true;
        } else {
            auxField.valid = false;
        }
        onChangeValue?.(auxField)
        setDynamicField(auxField)
    }

    const onUpdateField = (fieldForm: IFormField) => {
        const tint = colors.warning as PaletteColors
        alertField.onChangeDisplay(true, {
            title: updateField,
            message: <CreateFieldComponent onAddField={handlerCreateUpdateField} field={fieldForm} />,
            color: tint,
            extraData: {
                colorClassName: 'warning',
                enableConfirm: false,
                enableCancel: false,
                enableClose: true
            }
        });
    }

    const renderAddButton = useMemo(() => {
        if (isEmbedded) return null
        return (
            <div style={{ display: 'flex' }}>
                <ButtonComponent
                    rounded={false}
                    isText={true}
                    textButton="Add Field"
                    onPressButton={onNewField}
                    icon={<IconComponent family={IconFamily.feather} name='FiPlus' color={colors.secondary} />}
                    iconPos={ButtonIconPosition.left}
                    className='btn-secondary'
                    container={{
                        borderRadius: 3.5,
                        padding: 5,
                        paddingRight: 10,
                        marginLeft: 'auto'
                    }}
                    disable={loading}
                />
            </div>
        );
    }, [
        dynamicField,
        isEmbedded,
        loading
    ]);

    const renderCustomLabel = useCallback((labelComponent: React.JSX.Element, fieldForm: IFormField) => {
        return (
            <div className="w-full flex flex-wrap justify-content-between align-items-center">
                {labelComponent}
                <div className="flex flex-wrap align-items-center">
                    <ButtonComponent
                        rounded={false}
                        isText={true}
                        onPressButton={() => onUpdateField(fieldForm)}
                        icon={<IconComponent family={IconFamily.feather} name='FiEdit' color={colors.secondary} />}
                        className='btn-secondary'
                        container={{
                            borderRadius: 3.5,
                            padding: 0,
                            height: 25,
                            width: 25
                        }}
                        disable={loading}
                    />
                    <ButtonComponent
                        rounded
                        isText
                        onPressButton={() => onRemoveField(fieldForm)}
                        icon={<IconComponent family={IconFamily.feather} name='FiTrash2' color={colors.warning} />}
                        className='btn-warning'
                        container={{
                            borderRadius: 3.5,
                            padding: 0,
                            height: 25,
                            width: 25
                        }}
                        disable={loading}
                    />
                </div>
            </div>
        )
    }, [
        dynamicField,
        loading,
        isEmbedded,
    ])

    const renderFields = useMemo(() => {
        if (isEmbedded) return null
        if (dynamicField?.value?.length > 0) {
            return (
                <Accordion
                    activeIndex={dynamicField?.value?.length > 0 ? undefined : 0}
                    className="custom-accordion"
                >
                    <AccordionTab header='Fields'>
                        {
                            dynamicField.value?.map((item, index) => (
                                <FormFieldComponent
                                    key={`renderFields_${item?.field}_${index + 1}`}
                                    field={{
                                        ...item,
                                        disabled: true
                                    }}
                                    form={dynamicField.value}
                                    renderCustomLabel={renderCustomLabel}
                                />
                            ))
                        }
                    </AccordionTab>
                </Accordion>
            )
        }
        return null
    }, [
        dynamicField,
        isEmbedded,
        loading
    ]);

    const onChangeSelect = (fieldForm: IFormField) => {
        setEmbedded(fieldForm)
        const embedded = fieldForm?.value?.length > 0
        const auxField = { ...dynamicField }
        const { extraData = {} } = auxField
        auxField.required = !embedded
        auxField['extraData'] = {
            ...extraData,
            embedded
        }
        onChangeValue?.(auxField)
        setDynamicField(auxField)
    }

    return {
        embedded,
        alertField,
        onChangeSelect,
        renderAddButton,
        renderFields
    }
}