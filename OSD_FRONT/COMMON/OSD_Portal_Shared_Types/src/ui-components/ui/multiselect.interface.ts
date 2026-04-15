import { IFormField } from './form.interfaces';

export interface MultiSelectComponentProps {
    field: IFormField;
    onChangeValue?: (field: IFormField) => void;
}

export interface MultiselectFieldConfig {
    enableFilter?: boolean;
    dataKey?: string;
    display?: 'chip' | 'comma';
    scrollHeight?: string;
    optionLabel?: string;
    optionValue?: string;
    optionGroupLabel?: string;
    optionGroupChildren?: string;
    selectedItemsLabel?: string;
    maxSelectedLabels?: number;
    virtualScrollEnabled?: boolean;
    loading?: boolean;
    clearable?: boolean;
    onRetryRequest?: () => Promise<void>;
    itemTemplate?: (item: any) => React.JSX.Element;
}
