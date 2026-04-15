import { FilterMatchMode } from 'primereact/api'
import { Checkbox } from 'primereact/checkbox'
import { Column, ColumnBodyOptions, ColumnHeaderOptions } from 'primereact/column'
import { DataTableRowExpansionTemplate, DataTableSelectionMultipleChangeEvent, DataTableStateEvent } from 'primereact/datatable'
import { VirtualScrollerProps } from 'primereact/virtualscroller'
import React, { useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import {
    DataTableActions,
    DataTableComponentProps,
    DataTableForm,
    ElementIteration,
    FieldValidationType,
    IconFamily,
    IFormField,
    InputChangeValueProps,
    InputIconPosition,
    TypeFormField
} from 'shared-types'
import { getIndexField } from '../../../../application'
import { colors } from '../../../../domain'
import { DictionaryContext } from '../../../providers'
import { ActionsComponent } from '../actions'
import { ButtonComponent } from '../buttons'
import { DataTableHeaderCheckboxComponent } from '../data-table-header-checkbox'
import { DataTablePaginatorComponent } from '../data-table-paginator'
import { FormFieldComponent } from '../form'
import { IconComponent } from '../icon'
import { InputTextComponent } from '../inputs'
import { TextEllipsisComponent } from '../text'
import { TooltipComponent } from '../tooltip'
import { DataTableStyles } from '../data-table'

enum Filter { search = 'search'}

const DEFAULT_VIRTUAL_SCROLLER_OPTIONS: VirtualScrollerProps = { lazy: false }

export const useDataTableHook = (props: DataTableComponentProps) => {

    const {
        dataKey = '',
        data = [],
        excludeSortFields = [],
        enableActions = false,
        enableHeader = true,
        enableDelete = true,
        enableCheckAllColumn = false,
        enableCreatedAt = true,
        enableEdit = true,
        enableView = false,
        enableCreate = false,
        headerRowFields = [],
        headerRowLabels = [],
        headerWidth = [],
        loading,
        moreActionItems = [],
        selectedItems = [],
        multiselect = false,
        form = false,
        className = '',
        actionContentStyles = {},
        classNameContainer = 'shadowContent',
        onPressAction,
        onPressCheckbox,
        renderActions,
        renderHeader,
        container = {},
        tableStyles = {},
        sortData = {},
        actionButtonLabels = {},
        renderBodyValue,
        validateRenderAction,
        enableSearch = true,
        filterFields,
        paginate,
        enableExpander,
        enableMenuAction,
        onPaginate,
        renderExpanderTemplate,
        onSelectAllColumn,
        onChangeSelectedItems,
        onRowClick,
        onSortDataTable,
        onFilterSearch,
        onChangeForm
    } = { ...props }

    const { getLabelLanguage} = useContext(DictionaryContext)

    const { searchPlaceholder, searchHint} = getLabelLanguage('uiComponents.dataTable')
        
    const [handlerSelection, setHandlerSelection] = useState<NodeJS.Timeout>(null)
    const [handlerSort, setHandlerSort] = useState<NodeJS.Timeout>(null)
    const [expandedRows, setExpandedRows] = useState(null);
    const [openAction, setOpenAction] = useState(false)
    const openActionRef = useRef(false)
    openActionRef.current = openAction
    const [search, setSearch] = useState<IFormField>({
        field: Filter.search,
        label: searchPlaceholder,
        placeholder: searchPlaceholder,
        type: TypeFormField.input,
        value: '',
        hint: searchHint,
        validationType: FieldValidationType.none,
        dirty: false,
        valid: false,
        required: false,
        active: true,
        config: {
            input: {
                isSearch: true,
                enableIconInput: true,
                iconPosition: InputIconPosition.right,
                timeOutSearch: 0.3,
                icon: <IconComponent family={IconFamily.ion5} name='IoSearchOutline' size={18} container={{ padding: 0 }} />
            }
        },
        extraData: {
            filters: {
                global: { value: '', matchMode: FilterMatchMode.CONTAINS }
            }
        }
    })
    const searchRef = useRef<IFormField>(null)
    searchRef.current = search

    const containerRef = useRef(null)

    const previousScrollTop = useRef(0);

    const [selectedRows, setSelectedRows] = useState<any[]>([]);
    const [sort, setSort] = useState<Record<string, any>>({ field: '', order: undefined })
         
        
    
    const sortRef = useRef<Record<string, any>>(null)
    sortRef.current = sort

    const [dataFields, setDataFields] = useState<DataTableForm[]>([])
    const dataFieldsRef = useRef<DataTableForm[]>([])
    dataFieldsRef.current = dataFields

    useEffect(() => {
        if (onChangeSelectedItems) {
            setSelectedRows([...selectedItems])
        }
    }, [
        selectedItems,
        onChangeSelectedItems
    ])

    useEffect(() => {
        if (onSortDataTable) {
            setSort({ ...sortData })
        }
    }, [
        sortData,
        onSortDataTable
    ])

    useEffect(() => {
        if (form) {
            setDataFields([...data] as any)
        }
    }, [
        data,
        form,
        onChangeForm
    ])

    const enableSort = useMemo(() => !!onSortDataTable, [onSortDataTable])

    const rows = useMemo(() => {
        const labels = [...headerRowLabels]
        const fields = [...headerRowFields]
        let existCreatedAt = false
        let existStatus = false
        if (data?.length > 0) existCreatedAt = Object.hasOwn(data[0], 'createdAt')
        if (data?.length > 0) existStatus = Object.hasOwn(data[0], 'status')
        if (enableCreatedAt && existCreatedAt && existStatus) {
            labels.splice(labels.length - 1, 0, 'Created At');
            fields.splice(fields.length - 1, 0, 'createdAt');
        } else if (enableCreatedAt && existCreatedAt) {
            labels.push('Created At');
            fields.push('createdAt');
        }
        return {
            labels,
            fields
        }
    }, [
        data,
        headerRowFields,
        headerRowLabels
    ])

    const onPressButton = (action: DataTableActions, data?: Record<string, any>) => {
        onPressAction?.(action, data)
    }

    const renderColumnActions = useMemo(() => {
        if (!enableActions) return null
        let items: ElementIteration[] = []
        let component = (value) => {
            items = [
                {
                    code: DataTableActions.view,
                    name: actionButtonLabels[DataTableActions.view] || 'View',
                    extraData: {
                        icon: 'pi pi-eye',
                        className: `btn-secondary btn-icon`,
                        action: () => onPressButton(DataTableActions.view, value)
                    },
                    active: enableView
                },
                {
                    code: DataTableActions.create,
                    name: actionButtonLabels[DataTableActions.create] || 'create',
                    extraData: {
                        icon: 'pi pi-plus',
                        className: `btn-secondary btn-icon`,
                        action: () => onPressButton(DataTableActions.create, value)
                    },
                    active: enableCreate
                },
                {
                    code: DataTableActions.update,
                    name: actionButtonLabels[DataTableActions.update] || 'Update',
                    extraData: {
                        icon: 'pi pi-pencil',
                        className: `btn-secondary btn-icon`,
                        action: () => onPressButton(DataTableActions.update, value)
                    },
                    active: enableEdit
                },
                {
                    code: DataTableActions.delete,
                    name: actionButtonLabels[DataTableActions.delete] || 'Delete',
                    extraData: {
                        icon: 'pi pi-trash',
                        className: `btn-warning btn-icon`,
                        action: () => onPressButton(DataTableActions.delete, value)
                    },
                    active: enableDelete
                }
            ]
            if (moreActionItems?.length > 0) {
                items = items.concat(moreActionItems.map(item => ({
                    ...item,
                    extraData: {
                        ...item.extraData,
                        action: () => onPressButton(item.code as any, value)
                    }
                })))
            }
            if (validateRenderAction) {
                let actions = {
                    [DataTableActions.delete]: enableDelete,
                    [DataTableActions.update]: enableEdit,
                    ...validateRenderAction(value)
                }
                items = items.map(item => ({
                    ...item,
                    active: actions[item.code]
                }));
            }
            items = items.filter(i => i?.active)
            switch (true) {
                case items.length > 3 || enableMenuAction:
                    return (
                        <div style={{
                            flexDirection: 'row',
                            justifyContent: 'center',
                            display: 'flex',
                            paddingLeft: 10,
                            paddingRight: 10
                        }}>
                            <ActionsComponent actions={items} onChangeOpen={(display) => setOpenAction(display)} />
                        </div>
                    )
                case items.length > 0:
                    return (
                        <div style={{
                            flexDirection: 'row',
                            justifyContent: 'left',
                            display: 'flex',
                            ...actionContentStyles
                        }}>
                            {
                                items.map((item, index) => (
                                    <TooltipComponent
                                        key={`renderButtons_${item.code}_${index + 1}`}
                                        content={item?.name}
                                    >
                                        <ButtonComponent
                                            rounded={false}
                                            outlined={false}
                                            isText
                                            icon={item.extraData.icon}
                                            className={`fadeIn ${item.extraData.className}`}
                                            container={{
                                                margin: 5,
                                                borderRadius: 4,
                                                padding: 0
                                            }}
                                            onPressButton={() => onPressButton(item.code as DataTableActions, value)}
                                        />
                                    </TooltipComponent>
                                ))
                            }
                        </div>
                    )
                default:
                    return null
            }
        }

        if (renderActions) component = renderActions
        return (
            <Column
                alignHeader='center'
                header={() => <TextEllipsisComponent text='Actions' numberLines={2} />}
                alignFrozen="right"
                frozen
                exportable={false}
                body={(dataValue) => component(dataValue)}
                style={{ minWidth: 75, backgroundColor: colors.white }}
            ></Column>
        )
    }, [
        renderActions,
        enableActions,
        moreActionItems,
        selectedRows,
        validateRenderAction,
        onPressAction,
        enableMenuAction
    ])

    const onChangeCheckbox = (data: any, column: string) => {
        onPressCheckbox?.(data, column)
    }

    const onChangeField = (fields: IFormField[], extraData?: DataTableForm) => {
        const auxDataFields = [...dataFieldsRef.current]
        let itemDataField = auxDataFields.find(df => df?.id === extraData?.id)
        if (itemDataField) {
            itemDataField.fields = [...fields]
            setDataFields(auxDataFields)
            onChangeForm?.(auxDataFields)
        }
    }

    const renderCheckbox = (data: any, column: string) => {
        return (
            <Checkbox
                onChange={() => onChangeCheckbox(data, column)}
                disabled={!!data?.disable}
                checked={data[column]}
            />
        )
    }

    const renderBody = (data: any, options: ColumnBodyOptions) => {
        const { field } = options
        if (renderBodyValue) {
            return renderBodyValue(data, field)
        }
        if (form) {
            const indexField = getIndexField(data?.fields, options.field) as number
            const auxField = { ...data.fields[indexField] }
            return (
                <div className='fadeIn'>
                    <FormFieldComponent
                        field={auxField}
                        form={data?.fields}
                        loading={loading}
                        onChangeField={onChangeField}
                        extraData={{ id: data?.id }}
                    />
                </div>
            )
        }
        switch (typeof data[field]) {
            case 'boolean': return renderCheckbox(data, field)
            case 'string': return <TextEllipsisComponent rawText={data[field]} text={data[field]} numberLines={1} />
            default: return null
        }
    }

    const handleSelectAllColumn = (field: string, value: boolean) => {
        if (onSelectAllColumn) {
            onSelectAllColumn(field, value);
        }
    }

    const headerCheckbox = (field, labels, index: number, options: ColumnHeaderOptions) => {
        return (
            <DataTableHeaderCheckboxComponent
                field={field}
                labels={labels}
                index={index}
                options={options}
                enableCheckAllColumn={enableCheckAllColumn}
                handleSelectAllColumn={handleSelectAllColumn} />
        );
    }

    const renderColumns = useMemo(() => {
        const { fields, labels } = rows
        return fields.map((item, index) => {
            const styleWidth = { minWidth: headerWidth[index] ?? 100 }
            return (
                <Column
                    key={`renderColumns_${item}_${index + 1}`}
                    field={item}
                    header={(options) => headerCheckbox(item, labels, index, options)}
                    body={renderBody}
                    style={styleWidth}
                    bodyStyle={styleWidth}
                    sortable={enableSort && !excludeSortFields.some(e => e === item)}
                ></Column>
            )
        })
    }, [
        form,
        dataFieldsRef?.current,
        enableActions,
        rows,
        multiselect,
        enableSort,
        headerWidth,
        renderActions
    ])

    const renderColumnMultiselect = useMemo(() => {
        if (!multiselect) return null
        return <Column selectionMode="multiple" headerStyle={{ width: '3rem' }}></Column>
    }, [
        multiselect
    ])

    const onChangeValue = useCallback(async (value: InputChangeValueProps) => {
        await onFilterSearch?.()
        value.field.config.input.loading = false
        setSearch(value.field)
    }, [
        onFilterSearch
    ])

    const renderSearch = useMemo(() => {
        if (!enableSearch) return null
        return (
            <div className='flex justify-content-left' style={{ marginRight: 10 }}>
                <InputTextComponent
                    field={{
                        ...searchRef.current,
                        disabled: searchRef.current?.disabled || loading
                    }}
                    onChangeValue={onChangeValue}
                />
            </div>
        )
    }, [
        enableSearch,
        searchRef?.current
    ])

    const renderTableHeader = useMemo(() => {
        if (!enableHeader) return null
        return (
            <div className={DataTableStyles.headerContainer}>
                {renderSearch}
                {renderHeader}
            </div>
        )
    }, [
        enableHeader,
        renderHeader,
        enableSearch,
        searchRef?.current
    ])

    const onScroll = (event: Record<string, any>) => {
        const { scrollTop, scrollHeight, clientHeight } = event.target;

        const isScrollingDown = scrollTop > previousScrollTop.current;
        previousScrollTop.current = scrollTop;

        if (!paginate && isScrollingDown && (scrollTop + clientHeight >= scrollHeight - 5)) {
            onPaginate?.()
        }
    }

    const renderExpander = useMemo(() => {
        if (
            dataKey?.trim?.()?.length > 0 &&
            enableExpander && renderExpanderTemplate
        ) {
            return (
                <Column expander style={{ width: '2rem' }} />
            )
        }
        return null

    }, [
        enableExpander,
        renderExpanderTemplate
    ])

    const rowExpansionTemplate = useCallback((data: Record<string, any>, options: DataTableRowExpansionTemplate) => {
        if (!enableExpander) return null
        return renderExpanderTemplate?.(data)
    }, [
        enableExpander
    ])

    const onSelectionChange = (event: DataTableSelectionMultipleChangeEvent<any[]>) => {
        const { value = [] } = event
        setSelectedRows(value)
        if (onChangeSelectedItems) {
            const delay = 300
            clearTimeout(handlerSelection);
            const handler = setTimeout(() => {
                onChangeSelectedItems(value)
            }, delay);
            setHandlerSelection(handler);
        }
    }

    const onSort = (e: DataTableStateEvent) => {
        const {
            sortField = '',
            sortOrder = undefined
        } = { ...e }
        const auxSort = {
            field: sortField,
            order: sortOrder
        }
        setSort(auxSort)
        if (onSortDataTable) {
            const delay = 300
            clearTimeout(handlerSort);
            const handler = setTimeout(() => {
                onSortDataTable(auxSort)
            }, delay);
            setHandlerSort(handler);
        }
    }

    const renderPaginator = useMemo(() => {
        return (
            <DataTablePaginatorComponent />
        )
    }, [
        onPaginate
    ])

    return {
        DEFAULT_VIRTUAL_SCROLLER_OPTIONS,
        containerRef,
        searchRef,
        loading,
        data,
        dataFieldsRef,
        dataKey,
        filterFields,
        className,
        container,
        classNameContainer,
        renderTableHeader,
        renderColumnActions,
        renderColumns,
        renderColumnMultiselect,
        paginate,
        tableStyles,
        selectedRows,
        sortRef,
        enableSort,
        onScroll,
        onPaginate,
        expandedRows,
        setExpandedRows,
        renderExpander,
        rowExpansionTemplate,
        openActionRef,
        onSelectionChange,
        onRowClick,
        onSort,
        renderPaginator
    }
}