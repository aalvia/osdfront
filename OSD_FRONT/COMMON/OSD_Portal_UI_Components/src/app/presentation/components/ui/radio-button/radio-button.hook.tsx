import React, { useEffect, useMemo, useRef, useState } from 'react'
import { ElementIteration, IFormField, RadioButtonComponentProps, TypeRadioButton } from 'shared-types'
import { RadioButtonStyles } from '.'
import { RadioComponent } from './radio'

export const useRadioButtonHook = (props: RadioButtonComponentProps) => {

    const {
        containerStyle = {},
        contentRadioStyle = {},
        contentTextStyle = { flex: 1 },
        textNameStyle = {},
        textDescriptionStyle = {},
        containerOptionStyle = {},
        customRadio,
        field,
        textAllSelection = 'All',
        onChangeComplete
    } = { ...props }
    const enableAllCheckOption = typeof field?.config?.radio?.enableAllCheckOption === 'boolean' ? field?.config?.radio?.enableAllCheckOption : true

    const [fieldRadio, setFieldRadio] = useState<IFormField>(null)
    const fieldRadioRef = useRef<IFormField>(null)
    fieldRadioRef.current = fieldRadio

    const [handlerCompleteSelection, setHandlerCompleteSelection] = useState<NodeJS.Timeout>(null)

    useEffect(() => {
        setFieldRadio({ ...field })
    }, [
        field,
        field?.extraData?.data,
        props
    ])

    const label = useMemo(() => {
        return fieldRadioRef?.current?.label
    }, [
        fieldRadioRef?.current?.label
    ])

    const placeholder = useMemo(() => {
        return fieldRadioRef?.current?.placeholder
    }, [
        fieldRadioRef?.current?.placeholder
    ])

    const type = useMemo(() => {
        return fieldRadioRef?.current?.config?.radio?.typeCheckBox ?? TypeRadioButton.checkbox
    }, [
        fieldRadioRef?.current?.config?.radio?.typeCheckBox
    ])

    const multiple = useMemo(() => {
        return !!fieldRadioRef?.current?.config?.radio?.multipleCheckBox
    }, [
        fieldRadioRef?.current?.config?.radio?.multipleCheckBox
    ])

    const values = useMemo(() => {
        return fieldRadioRef?.current?.extraData?.data ?? []
    }, [
        fieldRadioRef?.current
    ])

    const existHeader = useMemo(() => {
        return label?.trim?.()?.length > 0 || placeholder?.trim?.()?.length > 0
    }, [
        label,
        placeholder
    ])

    const selectedOptionItems = useMemo(() => {
        let auxSelectedOptionItems = []
        if (fieldRadioRef?.current?.value?.length > 0) {
            auxSelectedOptionItems = fieldRadioRef.current.value.map(item => item)
        }
        return auxSelectedOptionItems
    }, [
        fieldRadioRef?.current
    ])

    const isSelectedOption = (option: ElementIteration) => {
        return selectedOptionItems.some(selected => selected?.code === option.code);
    }

    const onSelectedOption = async (option: ElementIteration, value: boolean) => {
        if (option.code === 'ALL_OPTION_CHECK_BOX') {
            onAddRemoveAllSelectedOption(value)
        } else {
            onAddRemoveOneSelectedOption(option)
        }
        onCompleteSelection()
    }

    const onChangeValues = (values: ElementIteration[]) => {
        const auxField = { ...fieldRadioRef.current }
        auxField.value = [...values]
        auxField.dirty = true
        auxField.valid = values?.length > 0
        setFieldRadio(auxField)
    }

    const onCompleteSelection = () => {
        const delay = typeof fieldRadioRef?.current?.config?.radio?.delay === 'number' ? fieldRadioRef?.current?.config?.radio?.delay : 0
        clearTimeout(handlerCompleteSelection);
        const handler = setTimeout(() => {
            onChangeComplete?.(fieldRadioRef?.current)
        }, delay);
        setHandlerCompleteSelection(handler);
    }

    const onAddRemoveAllSelectedOption = (value: boolean) => {
        onChangeValues(value ? values : [])
    }

    const onAddRemoveOneSelectedOption = (option: ElementIteration) => {
        let auxSelectedOptionItems = [...selectedOptionItems]
        const exist = auxSelectedOptionItems.some(selected => selected?.code === option.code)
        if (multiple) {
            if (exist) {
                const findIndex = auxSelectedOptionItems.findIndex(selected => selected?.code === option.code)
                auxSelectedOptionItems.splice(findIndex, 1)
            } else {
                auxSelectedOptionItems.push(option)
            }
        } else {
            auxSelectedOptionItems = exist ? [] : [option]
        }
        onChangeValues(auxSelectedOptionItems)
    }

    const renderOptionMultiple = () => {
        if (multiple && enableAllCheckOption) {
            const optionMultiple: ElementIteration = {
                code: 'ALL_OPTION_CHECK_BOX',
                name: textAllSelection,
                description: 'Select all options'
            }
            return (
                <RadioComponent
                    type={type}
                    option={optionMultiple}
                    contentRadioStyle={contentRadioStyle}
                    contentTextStyle={contentTextStyle}
                    textNameStyle={textNameStyle}
                    textDescriptionStyle={textDescriptionStyle}
                    containerOptionStyle={containerOptionStyle}
                    isSelected={selectedOptionItems?.length === values?.length}
                    onSelectOption={onSelectedOption}
                    customRadio={customRadio}
                    {...props}
                />
            )
        }
        return null
    }

    const renderRequiredCharacter = () => {
        if (fieldRadioRef?.current?.required) {
            return (
                <span className={RadioButtonStyles.requiredText}>* </span>
            )
        }
        return null
    }

    const renderCheckBoxHeader = () => {
        if (existHeader) {
            return (
                <div style={{
                    paddingBottom: existHeader ? 15 : 0
                }}>
                    {
                        fieldRadioRef?.current?.label?.trim?.()?.length > 0 ? (
                            <p className={RadioButtonStyles.checkBoxLabelStyle}>{renderRequiredCharacter()}{label}</p>
                        ) : null
                    }
                    {
                        fieldRadioRef?.current?.placeholder?.trim?.()?.length > 0 ? (
                            <p className={RadioButtonStyles.checkBoxPlaceholderStyle}>{placeholder}</p>
                        ) : null
                    }
                </div>
            )
        }
        return null
    }

    return {
        type,
        containerStyle,
        values,
        contentRadioStyle,
        contentTextStyle,
        textNameStyle,
        textDescriptionStyle,
        containerOptionStyle,
        customRadio,
        renderOptionMultiple,
        isSelectedOption,
        onSelectedOption,
        renderCheckBoxHeader
    }
}