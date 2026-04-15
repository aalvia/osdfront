import {
    DataTable,
    DataTableExpandedRows,
    DataTableRowExpansionTemplate,
    DataTableRowGroupFooterTemplateType,
    DataTableRowGroupHeaderTemplateType,
    DataTableValueArray,
} from 'primereact/datatable';

import { DataTableForm, ElementIteration, LoadingMessage } from '../..';
import { DataTableActions } from './data-table.enum';
import { VirtualScrollerProps } from 'primereact/virtualscroller';

export interface DataTableRenders {
    renderActions?: (data: any) => React.JSX.Element;
    renderHeader?: React.ReactNode;
    renderBodyValue?: (data: any, field: string) => React.JSX.Element;
    renderExpanderTemplate?: (data: Record<string, any>, options: DataTableRowExpansionTemplate) => React.JSX.Element;
}

export interface DataTableEnables {
    enableActions?: boolean;
    enableHeader?: boolean;
    enableEdit?: boolean;
    enableCreate?: boolean;
    enableDelete?: boolean;
    enableCancel?: boolean;
    enableSave?: boolean;
    enableSearch?: boolean;
    enableExpander?: boolean;
    enableView?: boolean;
    enableCheckAllColumn?: boolean;
    enableCreatedAt?: boolean;
    enableUpdatedAt?: boolean;
    enableMenuAction?: boolean;
}

export interface ActionButtonLabel {
    create?: string;
    view?: string;
    update?: string;
    delete?: string;
}

export interface DataTableVirtualOptionsProps extends VirtualScrollerProps {}

export interface DataTableBaseProps extends DataTableRenders, DataTableEnables {
    dataKey?: string;
    data?: Record<string, any>[];
    excludeHeaderRowFields?: string[];
    excludeHeaderRowLabels?: string[];
    headerRowFields?: string[];
    headerRowLabels?: string[];
    headerWidth?: number[];
    headerMinWidth?: number[];
    columnsExtraProps?: Record<string, any>;
    loading?: boolean;
    loadingIds?: Record<string, boolean>;
    title?: string | React.ReactNode;
    multiselect?: boolean;
    groupRowsBy?: string;
    rowGroupMode?: 'subheader' | 'rowgroup';
    rowGroupHeaderTemplate?: DataTableRowGroupHeaderTemplateType<any[]>;
    rowGroupFooterTemplate?: DataTableRowGroupFooterTemplateType<any[]>;
    expandedRows?: DataTableValueArray | DataTableExpandedRows;
    setExpandedRows?: (expandedRows: DataTableValueArray | DataTableExpandedRows) => void;
    onPressAction?: (action: DataTableActions | string, data?: Record<string, any>) => void;
    onPressCheckbox?: (data: any, column: string) => void;
    className?: string;
    classNameContainer?: string;
    container?: React.CSSProperties;
    tableStyles?: React.CSSProperties;
    validateRenderAction?: (value: any) => any;
    moreActionItems?: ElementIteration[];
    onChangeSelectedItems?: (selectedItems: Record<string, any>[]) => void;
    selectedItems?: Record<string, any>[];
    onSelectAllColumn?: (column: string, value: boolean) => void;
    actionContentStyles?: React.CSSProperties;
    form?: boolean;
    onChangeForm?: (form: DataTableForm[], extraData?: Record<string, any>, moreData?: Record<string, any>) => void;
    actionButtonLabels?: ActionButtonLabel;
    deleteActionInLastPosition?: boolean;
    onCancelRequest?: () => void;
    onRetryRequest?: () => void;
    emptyReason?: string;
    search?: string;
    selectionMode?: any;
    onRowClassName?: (data: Record<string, any>, options: Record<string, any>) => string;
    columnActionStyles?: React.CSSProperties;
    virtualScrollerOptions?: DataTableVirtualOptionsProps;
    messageOptions?: LoadingMessage;
}

export interface DataTableComponentProps extends DataTableBaseProps {
    tableRef?: React.LegacyRef<DataTable<any[]>>;
    excludeSortFields?: string[];
    filterFields?: string[];
    paginate?: boolean;
    onPaginate?: () => void;
    sortData?: Record<string, any>;
    enableLocalSort?: boolean;
    onRowClick?: (event: any) => void;
    onSortDataTable?: (sort: Record<string, any>) => void;
    onFilterSearch?: () => Promise<void>;
}

export interface TableFieldConfig extends DataTableComponentProps {
    idRow?: string;
}

export interface DataTableFormComponentProps extends DataTableComponentProps {}

export interface DataTableHeaderCheckboxComponentProps {
    field: string;
    labels: string[];
    index: number;
    options: Record<string, any>;
    enableCheckAllColumn?: boolean;
    handleSelectAllColumn?: (field: string, value: boolean) => void;
}

export interface DataTablePaginatorComponentProps {}
