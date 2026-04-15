import { Checkbox } from 'primereact/checkbox';
import { InputSwitch } from 'primereact/inputswitch';
import { RadioButton } from 'primereact/radiobutton';
import React, { useEffect, useRef, useState } from 'react';
import { ButtonIconPosition, IconFamily, PaletteColors, RadioComponentProps, TypeRadioButton } from 'shared-types';
import { RadioStyles } from '.';
import { colors } from '../../../../../domain';
import { IconComponent } from '../../icon';
import { ButtonComponent } from '../../buttons';

export const useRadioHook = (props: RadioComponentProps) => {
    const {
        type,
        isSelected,
        option,
        tintColor,
        contentRadioStyle = {},
        contentTextStyle = { flex: 1 },
        textDescriptionStyle = {},
        textNameStyle = {},
        customRadio,
        onSelectOption,
        unSelectColor,
        disabled,
        invert,
        containerOptionStyle,
        radioClassName,
        leftContent,
        rightContent,
    } = { ...props };

    const [value, setValue] = useState(false);
    const valueRef = useRef(false);
    valueRef.current = value;

    useEffect(() => {
        setValue(!!isSelected);
    }, [isSelected]);

    const onChangeValue = (isOn: boolean) => {
        if (disabled) return null;
        setValue(isOn);
        onSelectOption?.(option, isOn);
    };

    const getOutlineStyle = (color: string) => {
        const auxColor = valueRef?.current ? color : 'transparent';
        let styleOutline: React.CSSProperties = {
            marginTop: 5,
            marginBottom: 5,
        };
        if (type === TypeRadioButton.outline) {
            styleOutline = {
                padding: 3,
                marginTop: 2,
                marginBottom: 2,
                paddingTop: 10,
                paddingBottom: 10,
                paddingLeft: 15,
                paddingRight: 15,
                borderWidth: 1,
                borderRadius: 5,
                backgroundColor: auxColor === 'transparent' ? auxColor : `${auxColor}33`,
                borderColor: auxColor,
            };
        }
        return styleOutline;
    };

    const renderTextContent = () => {
        if (type === TypeRadioButton.button) return null;
        if (option?.code?.trim?.().length > 0 && option?.name?.trim?.().length > 0) {
            const { name } = { ...option };
            const color = tintColor || colors.primary;
            return (
                <div style={contentTextStyle}>
                    <div
                        className={RadioStyles.contentTextStyle}
                        style={{ ...contentTextStyle, ...getOutlineStyle(color) }}
                        onClick={() => onChangeValue(!valueRef?.current)}
                    >
                        <div>
                            <p className={RadioStyles.textNameStyle} style={{ ...textNameStyle }}>
                                {name}
                            </p>
                            {option?.description?.trim?.().length > 0 ? (
                                <p className={RadioStyles.textDescriptionStyle} style={{ ...textDescriptionStyle }}>
                                    {option.description}
                                </p>
                            ) : null}
                        </div>
                    </div>
                </div>
            );
        }
        return null;
    };

    const renderCheckBox = (color = PaletteColors.secondary) => {
        return (
            <div className="flex">
                <Checkbox
                    onChange={(e) => onChangeValue(e.checked)}
                    disabled={!!disabled}
                    checked={valueRef?.current}
                    className={`cb-${color}`}
                />
            </div>
        );
    };

    const renderCheck = (color: string) => {
        if (value) {
            return <IconComponent family={IconFamily.fontAwesome6} name="FaCheck" size={20} color={color} />;
        }
        return null;
    };

    const renderRadio = () => {
        return (
            <div style={{ flex: 1 }}>
                <RadioButton onChange={(e) => onChangeValue(e.value)} checked={valueRef?.current} />
            </div>
        );
    };

    const renderButton = () => {
        return (
            <div style={{ flex: 1 }}>
                <ButtonComponent
                    textButton={option.name}
                    rounded={false}
                    onPressButton={() => onChangeValue(!isSelected)}
                    icon={
                        option?.extraData?.icon ? (
                            <IconComponent
                                family={option?.extraData?.icon?.family}
                                name={option?.extraData?.icon?.name}
                                color={isSelected ? 'white' : null}
                            />
                        ) : null
                    }
                    iconPos={ButtonIconPosition.left}
                    className={`btn-${isSelected ? 'secondary' : 'white'} btn-icon`}
                    container={{
                        borderRadius: 50,
                        paddingLeft: '0.5rem',
                        paddingRight: '0.5rem',
                        paddingTop: '0.3rem',
                        paddingBottom: '0.3rem',
                    }}
                />
            </div>
        );
    };

    const renderCustomRadio = () => {
        if (customRadio) {
            return customRadio(value);
        }
        return renderCheckBox();
    };

    const renderToggle = () => {
        return (
            <div
                style={{
                    display: 'flex',
                    alignItems: 'center',
                }}
                className={radioClassName}
            >
                <InputSwitch checked={valueRef?.current} onChange={(e) => onChangeValue(e.value)} />
            </div>
        );
    };

    const renderComponent = () => {
        const color = (tintColor || colors.primary) as PaletteColors;
        let component: React.ReactNode = null;
        const showRadioContent =
            option?.code?.trim?.().length > 0 && option?.name?.trim?.().length > 0 && type !== 'outline';
        if (showRadioContent) {
            switch (type) {
                case TypeRadioButton.toggle:
                    component = renderToggle();
                    break;
                case TypeRadioButton.check:
                    component = renderCheck(color);
                    break;
                case TypeRadioButton.custom:
                    component = renderCustomRadio();
                    break;
                case TypeRadioButton.radio:
                    component = renderRadio();
                    break;
                case TypeRadioButton.button:
                    component = renderButton();
                    break;
                default:
                    component = renderCheckBox(color);
                    break;
            }
        }
        return component ? <div style={{ ...contentRadioStyle }}>{component}</div> : null;
    };

    const renderLeftContent = () => {
        if (leftContent) {
            return leftContent?.(option);
        }
        return null;
    };

    const renderRightContent = () => {
        if (rightContent) {
            return rightContent?.(option);
        }
        return null;
    };

    return {
        invert,
        containerOptionStyle,
        disabled,
        option,
        value,
        renderTextContent,
        renderComponent,
        renderLeftContent,
        renderRightContent,
    };
};
