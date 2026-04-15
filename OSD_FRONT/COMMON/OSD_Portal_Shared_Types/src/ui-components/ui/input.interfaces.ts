import { FieldValidationType, IFormField, InputIconPosition, InputNumberMode, TypeInput } from '.';

export interface InputStatusIndicator {
    error: string;
    success: string;
    onFocus: string;
    onBlur: string;
    disabled?: string;
    successIcon?: string;
}

export interface InputStyles {
    container?: React.CSSProperties;
    content?: React.CSSProperties;
    inputTextStyle?: React.CSSProperties;
    inputDateTextStyle?: React.CSSProperties;
}

export interface InputChangeValueProps {
    field: IFormField;
    equalField?: IFormField;
    dirty?: boolean;
}

export interface InputTextComponentProps extends InputStyles {
    field: IFormField;
    equalField?: IFormField;
    onChangeValue: (value: InputChangeValueProps) => void;
    onPressInputDate?: (field: IFormField, index?: number, extraData?: any) => void;
    colorStatusInput?: InputStatusIndicator;
    scrollRef?: any;
}

export interface InputFieldNumberConfig {
    isNumber?: boolean;
    min?: number;
    max?: number;
    prefix?: string;
    suffix?: string;
    mode?: InputNumberMode;
    currency?: string;
    currencyDisplay?: string;
    useGrouping?: boolean;
    minFractionDigits?: number;
    maxFractionDigits?: number;
    locale?: string;
}

export interface InputFieldSearchConfig {
    isSearch?: boolean;
    icon?: React.JSX.Element;
    enableIconInput?: boolean;
    timeOutSearch?: number;
    loading?: boolean;
}

export interface InputFieldOtpConfig extends InputStyles {
    length?: number;
    type?: TypeInput;
    secured?: boolean;
    onlyNumbers?: boolean;
}

export interface InputFieldConfig extends InputStyles, InputFieldNumberConfig, InputFieldSearchConfig {
    typeMask?: any;
    typeMaskOptions?: any;
    equalField?: string;
    validateEquals?: boolean;
    validationTypeEquals?: FieldValidationType;
    iconStatus?: boolean;
    backgroundColor?: string;
    hideHint?: boolean;
    customHeightInput?: number;
    extraData?: any;
    type?: TypeInput;
    floating?: boolean;
    maxLength?: number;
    minLength?: number;
    disabledColorStatus?: boolean;
    isPassword?: boolean;
    isTextArea?: boolean;
    autoResize?: boolean;
    rows?: number;
    iconPosition?: InputIconPosition;
    autocomplete?: boolean;
    autocompleteItems?: string[];
    enableCapitalize?: boolean;
    toggleMask?: boolean;
    callback?: (field: IFormField) => Promise<any>;
}

export interface InputChipFieldConfig {
    addOnBlur?: boolean;
    removable?: boolean;
    allowDuplicate?: boolean;
    max?: number;
    separator?: string;
    keyfilter?: any;
    dataKey?: string;
    dataName?: string;
    pt?: Record<string, any>;
}

export interface InputOtpComponentProps extends InputStyles {
    field: IFormField;
    onChangeValue: (value: InputChangeValueProps) => void;
    scrollRef?: any;
}

export interface InputOtpComponentPropsRef {
    validateOtp: () => void;
}

export interface InputChipComponentProps {
    dataKey?: string;
    field: IFormField;
    onChangeValue: (value: InputChangeValueProps) => void;
}
