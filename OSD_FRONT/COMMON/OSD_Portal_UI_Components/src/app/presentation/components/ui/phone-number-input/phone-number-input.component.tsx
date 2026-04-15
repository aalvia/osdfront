import { Dropdown } from 'primereact/dropdown';
import { InputMask } from 'primereact/inputmask';
import React from 'react';
import { PhoneNumberInputProps } from 'shared-types';
import { usePhoneNumberInputHook } from '.';
import { colors } from '../../../../domain';

export const PhoneNumberInputComponent = (props: PhoneNumberInputProps) => {
    const {
        value,
        inputFieldRef,
        inputPhoneCodeItems,
        selectedItemRef,
        phoneItem,
        valueTemplate,
        itemTemplate,
        onChangeDropdown,
        onChange,
    } = usePhoneNumberInputHook(props);

    return (
        <div
            style={{
                display: 'flex',
                alignItems: 'center',
                width: '100%',
                margin: '0%',
                padding: '0%',
                backgroundColor: colors.whiteBackGray,
                borderRadius: 5,
                borderWidth: 1,
                borderColor: colors.lavender,
                borderStyle: 'solid',
            }}
        >
            <Dropdown
                style={{ width: '3.5rem', marginRight: '1%' }}
                id={inputFieldRef?.current?.field}
                value={selectedItemRef?.current}
                options={inputPhoneCodeItems}
                onChange={onChangeDropdown}
                placeholder="Select an option"
                optionLabel="name"
                optionValue="code"
                className="custom-dropdown-phone-input"
                panelClassName="shadowContent custom-dropdown-panel"
                filter={true}
                filterBy="code,name,description"
                itemTemplate={itemTemplate}
                valueTemplate={valueTemplate}
                loading={!Array.isArray(inputPhoneCodeItems)}
                disabled={inputFieldRef?.current?.disabled}
            />
            <div className="p-inputgroup flex-1" style={{ alignItems: 'center' }}>
                <p
                    style={{
                        opacity: inputFieldRef?.current?.disabled ? 0.38 : 1,
                    }}
                >
                    {phoneItem?.phoneCode ?? ''}
                </p>
                {phoneItem ? (
                    <InputMask
                        id={`${inputFieldRef?.current?.field}-mask`}
                        value={value}
                        onChange={onChange}
                        mask={phoneItem?.phoneMask ?? ''}
                        placeholder={phoneItem?.phoneMask ?? ''}
                        disabled={inputFieldRef?.current?.disabled}
                        className="custom-phone-number"
                    />
                ) : null}
            </div>
        </div>
    );
};
