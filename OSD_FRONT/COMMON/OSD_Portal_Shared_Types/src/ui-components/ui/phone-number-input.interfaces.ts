import { InputStyles, InputChangeValueProps } from "./input.interfaces";
import { IFormField } from '.';

export interface PhoneNumberInputProps extends InputStyles {
    field: IFormField;    
    onChangeValue?: (field: IFormField) => void;        
}

export interface PhoneNumberInputConfig {
    callback?: () => Promise<void>
}