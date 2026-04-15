import { IFormField } from "./form.interfaces";

export interface PickListComponentProps {
    field: IFormField;
    onChangeValue?: (field: IFormField) => void;
}

export interface PickListFieldConfig {
    dataKey?: string;
}