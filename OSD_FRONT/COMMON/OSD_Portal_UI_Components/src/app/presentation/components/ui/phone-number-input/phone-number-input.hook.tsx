import { CatalogController, consoleLog, onCancelToken } from 'library-generic';
import { DropdownChangeEvent } from 'primereact/dropdown';
import { InputMaskChangeEvent } from 'primereact/inputmask';
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
    ElementIteration,
    IFormField,
    InputPhoneCodeData,
    InputPhoneCodeResponse,
    PhoneNumberInputProps,
    QueryContext,
    TypeLoading
} from 'shared-types';
import { useLoadingData } from '../../../hooks';
import { ImageComponent } from '../image';

const DEFAULT_COUNTRY_CODE = 'US'

enum message {
    wrongFormatNumber = 'Wrong format number',
    empty = ''
}

export const usePhoneNumberInputHook = (props: PhoneNumberInputProps) => {
    const {
        field,
        onChangeValue,
    } = { ...props }

    const findData = useLoadingData<InputPhoneCodeResponse, InputPhoneCodeData>({ dataKey: 'data' })

    const [selectedItem, setSelectedItem] = useState<ElementIteration>(null)
    const selectedItemRef = useRef<ElementIteration>()
    selectedItemRef.current = selectedItem

    const [inputField, setInputField] = useState<IFormField>({ ...field })
    const inputFieldRef = useRef<IFormField>(null)
    inputFieldRef.current = inputField

    useEffect(() => {
        onGetAllInputPhoneCode()
        return () => {
            onCancelToken(QueryContext.getAllInputPhoneCode)
        }
    }, [])

    const inputPhoneCodeItems = useMemo(() => {
        const items: ElementIteration[] = findData.existDataList() ? findData.getDataList().map(item => ({
            code: item.code,
            name: item.name,
            description: item?.phoneCode,
            extraData: {
                ...item
            }
        })) : null
        return items
    }, [
        findData?.dataRef?.current?.data
    ])

    useEffect(() => {
        let item: ElementIteration = inputPhoneCodeItems?.find(o => o?.code === DEFAULT_COUNTRY_CODE)
        if (field?.value?.trim?.()?.length > 0) {
            item = inputPhoneCodeItems?.find(o => field?.value?.startsWith?.(o?.extraData?.phoneCode))
        }
        if (!item) {
            item = inputPhoneCodeItems?.find(o => o?.code === DEFAULT_COUNTRY_CODE)
        }
        setSelectedItem(item)
        setInputField({ ...field })
    }, [
        field,
        field?.value,
        inputPhoneCodeItems
    ])

    const phoneItem: InputPhoneCodeData = useMemo(() => {
        return selectedItemRef?.current?.code ? { ...selectedItemRef.current.extraData } : null
    }, [
        selectedItemRef?.current?.code
    ])

    const value: string = useMemo(() => {
        const inputValue: string = inputFieldRef?.current?.value
        let item: ElementIteration = inputPhoneCodeItems?.find(o => o?.code === DEFAULT_COUNTRY_CODE)
        if (field?.value?.trim?.()?.length > 0) {
            item = inputPhoneCodeItems?.find(o => inputValue?.startsWith(o?.extraData?.phoneCode))
        }
        const aux = inputValue?.trim?.()?.length > 0 ? inputValue.replace(item?.extraData?.phoneCode, '') : ''
        return aux
    }, [
        inputFieldRef?.current?.value,
        phoneItem?.code
    ])

    useEffect(() => {
        const phoneCode = selectedItem?.extraData?.phoneCode;
        const auxValue = field?.value?.substring(phoneCode?.length, phoneCode?.length + phoneItem?.phoneMask?.length)
        onChange({ value: auxValue } as InputMaskChangeEvent, true)
    }, [
        selectedItemRef?.current?.code
    ])

    const onGetAllInputPhoneCode = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        findData.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const result = await CatalogController.getAllInputPhoneCode()
        consoleLog('onGetAllInputPhoneCode', result)
        findData.setData(result)
        findData.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
    }

    const onChange = (e: InputMaskChangeEvent, ignoreEqual = false) => {
        if (!inputFieldRef?.current) return null
        if (!phoneItem) return null
        const {
            phoneMask = '',
            phoneCode = ''
        } = phoneItem
        const replacedValue = e?.value?.replace?.(phoneCode, '').replaceAll('_', '')
        let auxInputField: IFormField = { ...inputFieldRef.current }
        const replacedPreviousValue = auxInputField?.value?.replace?.(phoneCode, '').replaceAll('_', '')
        if (replacedValue !== replacedPreviousValue || ignoreEqual) {
            const valid = replacedValue?.length === phoneMask?.length
            auxInputField.value = `${phoneCode}${e?.value}`;
            auxInputField.dirty = true;
            auxInputField.valid = valid
            auxInputField.hint = message.wrongFormatNumber;
            auxInputField.disabled = false
            setInputField(auxInputField);
            onChangeValue?.(auxInputField)
        }
    }

    const itemTemplate = (option: ElementIteration) => {
        const item: InputPhoneCodeData = option?.extraData
        return (
            <div style={{
                display: 'flex',
                justifyContent: 'space-between',
            }}>
                <ImageComponent
                    width='30'
                    height='20'
                    source={item?.flag?.url}
                    style={{
                        objectFit: 'contain'
                    }}
                    container={{
                        justifySelf: 'center',
                        minWidth: 30
                    }}
                />
                <div>{option?.name}</div>
                <div> ({item?.phoneCode})</div>
            </div>
        );
    };

    const valueTemplate = useMemo(() => {
        return (
            <ImageComponent
                width='30'
                height='20'
                source={phoneItem?.flag?.url}
                style={{
                    objectFit: 'contain'
                }}
                container={{
                    justifySelf: 'center'
                }}
            />
        )
    }, [
        phoneItem?.code
    ])

    const onChangeDropdown = useCallback((e: DropdownChangeEvent) => {
        const nextItem = inputPhoneCodeItems.find(item => item.code === e.value)
        setSelectedItem(nextItem)
    }, [
        inputPhoneCodeItems
    ])

    return {
        value,
        inputFieldRef,
        inputPhoneCodeItems,
        selectedItemRef,
        phoneItem,
        valueTemplate,
        itemTemplate,
        setSelectedItem,
        onChange,
        onChangeDropdown
    }
}