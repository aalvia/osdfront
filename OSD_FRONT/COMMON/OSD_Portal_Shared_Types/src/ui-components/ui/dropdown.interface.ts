import { VirtualScrollerProps } from 'primereact/virtualscroller';
import { DropdownFields } from './dropdown.enums';
import { IFormField } from './form.interfaces';

export interface DropdownOption {
    [DropdownFields.Id]: string;
    [DropdownFields.Name]: string;
    [DropdownFields.Disabled]?: boolean;
    [DropdownFields.Options]?: DropdownOption[];
}

export interface DropdownComponentProps {
    field: IFormField;
    onChangeValue?: (field: IFormField) => void;
    valueTemplate?: (option: any, props: any) => React.ReactNode;
    itemTemplate?: (option: any) => React.ReactNode;
    dropdownIcon?: (opts: any) => React.ReactNode;
}

export interface DropdownFieldConfig {
    enableFilter?: boolean;
    dataKey?: string;
    optionLabel?: string;
    optionValue?: string;
    clearable?: boolean;
    loading?: boolean;
    onRetryRequest?: () => Promise<void>;
    appendTo?: HTMLElement | 'self' | (() => HTMLElement);
    virtualScrollerOptions?: VirtualScrollerProps;
}
