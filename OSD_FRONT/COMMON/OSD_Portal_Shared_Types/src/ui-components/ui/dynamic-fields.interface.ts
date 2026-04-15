import { IFormField } from "./form.interfaces";

export interface DynamicFieldsComponentProps {
    field: IFormField;
    onChangeValue?: (field: IFormField) => void;
    loading?: boolean;
}