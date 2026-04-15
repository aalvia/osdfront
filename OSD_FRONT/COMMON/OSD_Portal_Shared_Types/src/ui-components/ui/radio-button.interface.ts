import { ElementIteration } from '../../library-generic';
import { TypeRadioButton, IFormField, BaseGridComponentProps } from '.';

export interface RadioButtonComponentProps extends RadioStyles {
    field: IFormField;
    onChangeComplete?: (field: IFormField) => void;
    customRadio?: (isSelected?: boolean) => React.ReactNode;
}

export interface RadioStyles {
    containerStyle?: React.CSSProperties;
    contentRadioStyle?: React.CSSProperties;
    contentTextStyle?: React.CSSProperties;
    textNameStyle?: React.CSSProperties;
    textDescriptionStyle?: React.CSSProperties;
    containerOptionStyle?: React.CSSProperties;
    radioClassName?: string;
    tintColor?: string;
    unSelectColor?: string;
    textAllSelection?: string;
    invert?: boolean;
    leftContent?: (item?: ElementIteration) => React.ReactNode;
    rightContent?: (item?: ElementIteration) => React.ReactNode;
    renderCustomOption?: (item: ElementIteration, selected: boolean, onPress: any) => React.JSX.Element;
    mansory?: boolean;
    mansoryProps?: BaseGridComponentProps;
}

export interface RadioComponentProps extends RadioStyles {
    option: ElementIteration;
    isSelected?: boolean;
    type: TypeRadioButton;
    onSelectOption?: (option: ElementIteration, value: boolean) => void;
    customRadio?: (isSelected?: boolean) => React.ReactNode;
    isLastElement?: boolean;
    disabled?: boolean;
}

export interface RadioFieldConfig extends RadioStyles {
    multipleCheckBox?: boolean;
    typeCheckBox?: TypeRadioButton;
    delay?: number;
    contentTextStyle?: React.CSSProperties;
    enableAllCheckOption?: boolean;
}
