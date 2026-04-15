import { Column, ColumnBodyOptions, ColumnHeaderOptions } from "primereact/column"
import { DataTableSelectionMultipleChangeEvent } from "primereact/datatable"
import { VirtualScrollerProps } from "primereact/virtualscroller"
import React, { useContext, useEffect, useMemo, useRef, useState } from "react"
import { DataTableActions, DataTableForm, DataTableFormComponentProps, ElementIteration, IFormField } from "shared-types"
import { DataTableFormStyles } from "."
import { getIndexField } from "../../../../application"
import { DictionaryContext } from "../../../providers"
import { ActionsComponent } from "../actions"
import { ButtonComponent } from "../buttons"
import { DataTableHeaderCheckboxComponent } from "../data-table-header-checkbox"
import { FormFieldComponent } from "../form"
import { TextEllipsisComponent } from "../text"
import { TooltipComponent } from "../tooltip"

const DEFAULT_VIRTUAL_SCROLLER_OPTIONS: VirtualScrollerProps = {
    lazy: false
}

export const useDataTableFormHook = (props: DataTableFormComponentProps) => {

    const {
        dataKey = '',
        data = [],
        enableActions = false,
        enableHeader = true,
        enableDelete = true,
        enableCheckAllColumn = false,
        enableEdit = true,
        enableView = false,
        enableCreate = true,
        headerRowFields = [],
        headerRowLabels = [],
        loading,
        moreActionItems = [],
        selectedItems = [],
        multiselect = false,
        className = '',
        actionContentStyles = {},
        classNameContainer = 'shadowContent',
        onPressAction,
        renderActions,
        renderHeader,
        container = {},
        tableStyles = {},
        renderBodyValue,
        validateRenderAction,
        enableMenuAction,
        onSelectAllColumn,
        onChangeSelectedItems
    } = { ...props }

    const {
        getLabelLanguage
    } = useContext(DictionaryContext)

    /** const {
        searchPlaceholder,
        searchHint
    } =  */getLabelLanguage('uiComponents.dataTable')

    const [handlerSelection, setHandlerSelection] = useState<NodeJS.Timeout>(null)

    const [openAction, setOpenAction] = useState(false)
    const openActionRef = useRef(false)
    openActionRef.current = openAction

    const containerRef = useRef(null)
    const [selectedRows, setSelectedRows] = useState<any[]>([]);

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
        setDataFields([...data] as any)
    }, [
        data
    ])

    const rows = useMemo(() => {
        const labels = [...headerRowLabels]
        const fields = [...headerRowFields]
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
                    name: 'View',
                    extraData: {
                        icon: 'pi pi-eye',
                        className: `btn-secondary btn-icon`,
                        action: () => onPressButton(DataTableActions.view, value)
                    },
                    active: enableView
                },
                {
                    code: DataTableActions.create,
                    name: 'create',
                    extraData: {
                        icon: 'pi pi-plus',
                        className: `btn-secondary btn-icon`,
                        action: () => onPressButton(DataTableActions.create, value)
                    },
                    active: enableCreate
                },
                {
                    code: DataTableActions.update,
                    name: 'Update',
                    extraData: {
                        icon: 'pi pi-pencil',
                        className: `btn-secondary btn-icon`,
                        action: () => onPressButton(DataTableActions.update, value)
                    },
                    active: enableEdit
                },
                {
                    code: DataTableActions.delete,
                    name: 'Delete',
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
                                            className={item.extraData.className}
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
                style={{ minWidth: 75 }}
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

    const onChangeField = (fields: IFormField[], extraData?: DataTableForm) => {
        const auxDataFields = [...dataFieldsRef.current]
        let itemDataField = auxDataFields.find(df => df?.id === extraData?.id)
        if (itemDataField) {
            itemDataField.fields = [...fields]
            setDataFields(auxDataFields)
        }
    }

    const renderBody = (data: DataTableForm, options: ColumnBodyOptions) => {
        const { field } = options
        if (renderBodyValue) {
            return renderBodyValue(data, field)
        }
        const indexField = getIndexField(data?.fields, options.field) as number
        const auxField = { ...data.fields[indexField] }
        
        return (
            <FormFieldComponent
                field={auxField}
                form={data?.fields}
                loading={loading}
                onChangeField={onChangeField}
                extraData={{ id: data?.id }}
            />
        )
    }

    const handleSelectAllColumn = (field: string, value: boolean) => {
        if (onSelectAllColumn) {
            onSelectAllColumn(field, value);
        }
    }

    const headerCheckbox = (field: string, labels: string[], index: number, options: ColumnHeaderOptions) => {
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
            return (
                <Column
                    key={`renderColumns_${item}_${index + 1}`}
                    field={item}
                    header={(options) => headerCheckbox(item, labels, index, options)}
                    body={renderBody}
                    style={{ minWidth: 100 }}
                ></Column>
            )
        })
    }, [
        enableActions,
        rows,
        multiselect,
        renderActions
    ])

    const renderColumnMultiselect = useMemo(() => {
        if (!multiselect) return null
        return <Column selectionMode="multiple" headerStyle={{ width: '3rem' }}></Column>
    }, [
        multiselect
    ])

    const renderTableHeader = useMemo(() => {
        if (!enableHeader) return null
        return (
            <div className={DataTableFormStyles.headerContainer}>
                {renderHeader}
            </div>
        )
    }, [
        enableHeader,
        renderHeader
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

    return {
        DEFAULT_VIRTUAL_SCROLLER_OPTIONS,
        containerRef,
        loading,
        dataFieldsRef,
        dataKey,
        className,
        container,
        classNameContainer,
        renderTableHeader,
        renderColumnActions,
        renderColumns,
        renderColumnMultiselect,
        tableStyles,
        selectedRows,
        openActionRef,
        onSelectionChange
    }
}