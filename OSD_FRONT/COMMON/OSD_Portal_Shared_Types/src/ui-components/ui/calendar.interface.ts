import { CalendarIconPos, CalendarViewType, IFormField } from './';

export interface CalendarComponentProps {
    field?: IFormField;
    onChangeValue: (field: IFormField) => void;
}

export interface CalendarFieldConfig {
    selectionMode?: any;
    dateFormat?: string;
    showTime?: boolean;
    hourFormat?: any;
    timeOnly?: boolean;
    minDate?: any;
    maxDate?: any;
    disabledDates?: any[];
    disabledDays?: number[];
    readOnlyInput?: boolean;
    showButtonBar?: boolean;
    numberOfMonths?: number;
    dateTemplate?(event: any): React.ReactNode;
    headerTemplate?: () => React.JSX.Element;
    footerTemplate?: () => React.JSX.Element;
    view?: CalendarViewType;
    showIcon?: boolean;
    icon?: string | React.JSX.Element;
    iconPos?: CalendarIconPos;
    maxDateCount?: number;
    stepMinute?: number;
}
