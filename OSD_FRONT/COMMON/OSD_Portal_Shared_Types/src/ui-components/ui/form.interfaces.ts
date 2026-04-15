import {
    ButtonType,
    CalendarFieldConfig,
    DropdownFieldConfig,
    FieldValidationType,
    FileFieldConfig,
    IconComponentProps,
    InputChipFieldConfig,
    InputFieldConfig,
    InputFieldOtpConfig,
    MultiselectFieldConfig,
    PhoneNumberInputConfig,
    PickListFieldConfig,
    RadioFieldConfig,
    TableFieldConfig,
    TypeFormField,
} from '.';
import { ElementIteration } from '../..';

export interface FormComponentProps extends HandlerSubmitProps {
    fields?: IFormField[];
    containerStyle?: React.CSSProperties;
    fieldContentStyle?: React.CSSProperties;
    rowStyles?: React.CSSProperties;
    colStyles?: React.CSSProperties;
    fieldsetStyles?: React.CSSProperties;
    groupContainerStyle?: React.CSSProperties;
    groupContentStyle?: React.CSSProperties;
    groupContentClassname?: string;
    classNameFieldSet?: string;
    tintColor?: string;
    loading?: boolean;
    customFieldComponent?: (formField: IFormField, indexFormField?: number) => React.JSX.Element;
    validateDependency?: (formField: IFormField[], field: string) => void;
    scrollRef?: any;
    loadingView?: boolean;
    onChangeField?: (fields: IFormField[], extraData?: Record<string, any>, moreData?: Record<string, any>) => void;
    className?: string;
    disabled?: boolean;
    extraData?: Record<string, any>;
    mapOnlyActiveFields?: boolean;
    renderCustomLabel?: (currentComponent: React.JSX.Element, field: IFormField) => React.ReactNode;
}

export interface HandlerSubmitProps {
    handlerSubmitSize?: number;
    handlerSubmitBorderRadius?: number;
    handlerSubmitText?: string;
    handlerSubmitFontFamily?: string;
    handlerSubmitButtonType?: ButtonType;
    handlerSubmitTextColor?: string;
    handlerSubmitIcon?: IconComponentProps;
    handlerSubmit?: (data?: FormResult) => void;
    renderHeaderForm?: (formFields?: IFormField[]) => React.JSX.Element;
    renderFooterForm?: (formFields?: IFormField[]) => React.JSX.Element;
    renderBottomSubmitForm?: (formFields?: IFormField[]) => React.JSX.Element;
    renderTopFieldComponent?: (formField: IFormField) => React.JSX.Element;
    renderBottomFieldComponent?: (formField: IFormField) => React.JSX.Element;
    renderLeftFieldComponent?: (formField: IFormField) => React.JSX.Element;
    renderRightFieldComponent?: (formField: IFormField) => React.JSX.Element;
    renderCustomGroupHeader?: (group: ElementIteration) => React.JSX.Element;
    handlerSubmitStyles?: React.CSSProperties;
    handlerSubmitRowStyles?: React.CSSProperties;
    handlerSubmitColStyles?: React.CSSProperties;
    handlerSubmitContainer?: React.CSSProperties;
    handlerSubmitColClassnames?: string;
    submitButtonClassName?: string;
}

export interface FormComponentPropsRef {
    getFormStatus?: (changeStatus?: boolean) => boolean;
    getFormData?: () => Record<string, any>;
    getFormFields?: () => IFormField[];
    getFormField?: (field: string) => IFormField;
    changeFormField?: (formField: IFormField) => void;
    onResetForm?: (clearExtraData?: boolean) => IFormField[];
    onPressSubmit?: () => FormResult;
}

export interface FormFieldComponentProps extends FormComponentProps {
    field: IFormField;
    form: IFormField[];
}

export interface DataTableForm {
    id: string;
    fields?: IFormField[];
    disabled?: boolean;
}

export interface IFormField {
    field: string;
    label?: string;
    value: any;
    type: TypeFormField;
    hint?: string;
    validationType?: FieldValidationType;
    placeholder?: string;
    dirty?: boolean;
    valid?: boolean;
    disabled?: boolean;
    required?: boolean;
    active?: boolean;
    multiline?: boolean;
    readonly?: boolean;
    extraData?: any;
    size?: number;
    renderComponent?: (formField: IFormField) => React.JSX.Element;
    customValidation?: (
        formField: IFormField,
        extraData?: Record<string, any>,
        moreData?: Record<string, any>
    ) => IFormField;
    config?: {
        sizes?: FieldSize;
        input?: InputFieldConfig;
        otp?: InputFieldOtpConfig;
        radio?: RadioFieldConfig;
        table?: TableFieldConfig;
        dropdown?: DropdownFieldConfig;
        file?: FileFieldConfig;
        calendar?: CalendarFieldConfig;
        multiselect?: MultiselectFieldConfig;
        picklist?: PickListFieldConfig;
        inputPhone?: PhoneNumberInputConfig;
        inputChip?: InputChipFieldConfig;
    };
    fieldset?: FieldsetForm;
    group?: ElementIteration;
    tooltip?: string;
    valueTemplate?: (option: any, props: any) => React.ReactNode;
    itemTemplate?: (option: any) => React.ReactNode;
    dropdownIcon?: (opts: any) => React.ReactNode;
    [x: string]: any;
}

export interface FieldsetForm {
    code?: string;
    name?: string;
    order?: number;
}

export interface FieldSize {
    sm?: number;
    lg?: number;
    md?: number;
    xl?: number;
    xs?: number;
    xxl?: number;
    xxxl?: number;
}

export interface FormResultData {
    [x: string]: any;
}

export interface FormResult {
    raw?: IFormField[];
    data?: FormResultData;
    valid?: boolean;
}

export interface DynamicForm {
    formType?: string;
    formTypeName?: string;
    fields?: IFormField[];
    embedded?: boolean;
}
