import { consoleLog, formatCurrency, generateUuid, JournalController, onCancelToken } from 'library-generic';
import { Column } from 'primereact/column';
import { ColumnGroup } from 'primereact/columngroup';
import { Dropdown } from 'primereact/dropdown';
import { InputNumber } from 'primereact/inputnumber';
import { InputText } from 'primereact/inputtext';
import { Row } from 'primereact/row';
import React, { useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import {
    DataTableEditableComponentProps,
    ElementIteration,
    JournalDataTableValue,
    PaletteColors,
    QueryContext,
    TypeLoading,
    UUID,
    VendorListResponse,
} from 'shared-types';
import { CreateVendorComponent } from '.';
import { colors } from '../../../../domain';
import { useAlertConfirmHook, useLoadingData } from '../../../hooks';
import { DictionaryContext } from '../../../providers';
import { ButtonComponent, TooltipComponent } from '../../ui';

const getValue = (value: JournalDataTableValue[], emptyRow: JournalDataTableValue) => {
    if (value && value.length > 0) {
        return value;
    }
    return [{ ...emptyRow }];
};

const newVendorOption = { code: 'NEW', name: 'New Vendor' };

export const useDataTableEditableHook = ({
    value = [],
    onChangeValue,
    locationsOptions,
    selectedLocation,
    accountsOptions,
    loading,
    journal,
}: DataTableEditableComponentProps) => {
    const emptyRow: JournalDataTableValue = useMemo(() => {
        return {
            id: generateUuid(),
            idJournalDetail: UUID.empty,
            account: null,
            debit: 0,
            credit: 0,
            location: selectedLocation || null,
            vendor: null,
            txnDescription: '',
            memo: journal?.description || '',
        };
    }, [selectedLocation, journal]);

    const { getLabelLanguage } = useContext(DictionaryContext);

    const { titleCreate } = getLabelLanguage('journal.vendor');

    const [rows, setRows] = useState(getValue(value, emptyRow));
    const rowsRef = useRef<JournalDataTableValue[]>();
    rowsRef.current = rows;
    const vendors = useLoadingData<ElementIteration>();

    const alertVendor = useAlertConfirmHook({});

    useEffect(() => {
        onGetAllVendors();
        return () => {
            onCancelToken(QueryContext.getAllVendors)
        };
    }, []);

    useEffect(() => {
        onChangeValue?.(rows);
    }, [rows]);

    useEffect(() => {
        if (selectedLocation && rows.length === 1) {
            const auxRow = { ...rows[0] };
            auxRow.location = selectedLocation;
            setRows([{ ...auxRow }]);
        }
    }, [selectedLocation]);

    const onGetAllVendors = async (enableLoading = true, typeLoading: TypeLoading = TypeLoading.find) => {
        vendors.onChangeLoading(true, typeLoading, enableLoading);
        const result: VendorListResponse = await JournalController.getAllVendors({
            idExternalEnterprise: journal?.idExternalEnterprise,
        });
        consoleLog('onGetAllVendors', result);
        const items = result.data.map((item) => ({
            code: item?.idVendor,
            name: item?.name,
        }));
        vendors.setData([newVendorOption, ...items]);

        vendors.onChangeLoading(false, typeLoading, enableLoading);
    };

    const onCellEdit = (rowIndex, field, value) => {
        const updatedRows = [...rowsRef.current];
        updatedRows[rowIndex][field] = value;
        if (field === 'debit') {
            updatedRows[rowIndex]['credit'] = 0;
        } else if (field === 'credit') {
            updatedRows[rowIndex]['debit'] = 0;
        } else if (field === 'vendor' && value?.code === 'NEW') {
            updatedRows[rowIndex][field] = null;
            const tint = colors.warning as PaletteColors;
            alertVendor.onChangeDisplay(true, {
                title: titleCreate,
                message: (
                    <CreateVendorComponent alertVendor={alertVendor} getAllVendors={onGetAllVendors} journal={journal} />
                ),
                color: tint,
                extraData: {
                    colorClassName: 'warning',
                    enableConfirm: false,
                    enableCancel: false,
                    enableClose: true,
                },
            });
        }
        setRows(updatedRows);
    };

    const addRow = (index) => {
        const newRow = { ...emptyRow, id: generateUuid() };
        const updatedRows = [...rowsRef.current];
        if (updatedRows[index]?.debit > 0) {
            newRow.credit = updatedRows[index]?.debit;
        } else if (updatedRows[index]?.credit > 0) {
            newRow.debit = updatedRows[index]?.credit;
        }
        updatedRows.splice(index + 1, 0, newRow);
        setRows(updatedRows);
    };

    const deleteRow = (id) => {
        setRows(rowsRef.current.filter((row) => row.id !== id));
    };

    const renderAccountBody = useCallback(
        (rowData, options) => {
            return (
                <TooltipComponent content={rowData.account?.name}>
                    <DropdownComponent
                        rowData={rowData}
                        field="account"
                        optionsItems={accountsOptions}
                        options={options}
                        onCellEdit={onCellEdit}
                        style={{ width: '200px' }}
                    />
                </TooltipComponent>
            );
        },
        [accountsOptions]
    );

    const renderDebitBody = useCallback(
        (rowData, options) => {
            return (
                <InputNumberComponent
                    field="debit"
                    rowData={rowData}
                    onCellEdit={onCellEdit}
                    className="w-full"
                    style={{ height: 40 }}
                    options={options}
                />
            );
        },
        [rows]
    );

    const renderCreditBody = useCallback(
        (rowData, options) => {
            return (
                <InputNumberComponent
                    field="credit"
                    rowData={rowData}
                    onCellEdit={onCellEdit}
                    className="w-full"
                    style={{ height: 40 }}
                    options={options}
                />
            );
        },
        [rows]
    );

    const renderLocationBody = useCallback(
        (rowData, options) => {
            const disabled = locationsOptions.find(lo => lo.code === rowData.location?.code)?.disabled
            return (
                <TooltipComponent content={rowData.location?.name}>
                    <DropdownComponent
                        rowData={rowData}
                        field="location"
                        optionsItems={locationsOptions}
                        options={options}
                        onCellEdit={onCellEdit}
                        style={{ width: '200px' }}
                        disabled={disabled}
                    />
                </TooltipComponent>
            );
        },
        [rows, locationsOptions]
    );

    const renderVendorBody = useCallback(
        (rowData, options) => {
            return (
                <TooltipComponent content={rowData.vendor?.name}>
                    <DropdownComponent
                        rowData={rowData}
                        field="vendor"
                        optionsItems={(vendors?.data as any) || []}
                        options={options}
                        onCellEdit={onCellEdit}
                        style={{ width: '150px' }}
                        showClear
                    />
                </TooltipComponent>
            );
        },
        [rows, vendors?.data]
    );

    const renderDescriptionBody = useCallback(
        (rowData, options) => {
            return (
                <InputTextComponent
                    options={options}
                    rowData={rowData}
                    onCellEdit={onCellEdit}
                    field="txnDescription"
                    className="w-full"
                />
            );
        },
        [rows]
    );

    const renderMemoBody = useCallback(
        (rowData, options) => {
            return (
                <InputTextComponent
                    options={options}
                    rowData={rowData}
                    onCellEdit={onCellEdit}
                    field="memo"
                    className="w-full"
                />
            );
        },
        [rows]
    );

    const renderActionsBody = useCallback(
        (rowData: JournalDataTableValue, options) => {
            return (
                <Actions
                    rowData={rowData}
                    options={options}
                    addRow={addRow}
                    deleteRow={deleteRow}
                    selectedLocation={selectedLocation}
                    rows={rows}
                />
            );
        },
        [rows.length, selectedLocation]
    );

    const totalDebit = useMemo(() => {
        let total = 0;

        for (let row of rows) {
            total += row.debit;
        }

        return formatCurrency(total, 'USD');
    }, [rows]);

    const totalCredit = useMemo(() => {
        let total = 0;

        for (let row of rows) {
            total += row.credit;
        }

        return formatCurrency(total, 'USD');
    }, [rows]);

    const footerGroup = useMemo(() => {
        return (
            <ColumnGroup>
                <Row>
                    <Column footer="Totals:" colSpan={5} footerStyle={{ textAlign: 'right' }} />
                    <Column footer={totalDebit} />
                    <Column footer={totalCredit} />
                </Row>
            </ColumnGroup>
        );
    }, [rows]);

    return {
        rows,
        footerGroup,
        alertVendor,
        loading,
        onCellEdit,
        addRow,
        deleteRow,
        renderAccountBody,
        renderDebitBody,
        renderCreditBody,
        renderLocationBody,
        renderVendorBody,
        renderDescriptionBody,
        renderMemoBody,
        renderActionsBody,
    };
};

interface DropdownComponent {
    rowData?: any;
    field?: string;
    optionsItems?: any;
    options: any;
    onCellEdit?: any;
    style?: React.CSSProperties;
    className?: string;
    showClear?: boolean;
    disabled?: boolean;
}

const DropdownComponent = React.memo(
    ({ rowData, field, optionsItems, options, onCellEdit, className, style, showClear, disabled }: DropdownComponent) => {
        const dropdown = useMemo(() => {
            return (
                <Dropdown
                    dataKey="code"
                    value={rowData[field]}
                    optionLabel="name"
                    options={optionsItems}
                    onChange={(e) => onCellEdit(options.rowIndex, field, e.value)}
                    placeholder="Select an option"
                    style={{ ...style, height: 40 }}
                    className={className}
                    filter
                    showClear={showClear}
                    virtualScrollerOptions={{ itemSize: 40 }}
                    disabled={disabled}
                />
            );
        }, [rowData?.[field], optionsItems]);
        return dropdown;
    }
);

interface InputTextComponent {
    options?: any;
    rowData?: any;
    field?: string;
    className?: string;
    onCellEdit?: any;
}

const InputTextComponent = React.memo(({ rowData, options, field, className, onCellEdit }: InputTextComponent) => {
    const inputText = useMemo(() => {
        return (
            <TooltipComponent content={rowData[field]}>
                <InputText
                    value={rowData?.[field]}
                    onChange={(e) => onCellEdit(options.rowIndex, field, e.target.value)}
                    className={className}
                    style={{ height: 40 }}
                />
            </TooltipComponent>
        );
    }, [rowData?.[field], options.rowIndex]);

    return inputText;
});

interface InputNumberComponent {
    options?: any;
    rowData?: any;
    field?: string;
    className?: string;
    onCellEdit?: any;
    style?: React.CSSProperties;
}

const InputNumberComponent = React.memo(
    ({ rowData, options, field, className, onCellEdit, style }: InputNumberComponent) => {
        const inputNumber = useMemo(() => {
            return (
                <InputNumber
                    value={rowData[field]}
                    onChange={(e) => onCellEdit(options.rowIndex, field, e.value)}
                    className={className}
                    mode="currency"
                    currency="USD"
                    style={style}
                />
            );
        }, [rowData?.[field], options.rowIndex]);

        return inputNumber;
    }
);

interface ActionsProps {
    options?: any;
    rowData?: JournalDataTableValue;
    selectedLocation?: ElementIteration<Record<string, any>>;
    addRow?: (index: number) => void;
    deleteRow?: (id: string) => void;
    rows: JournalDataTableValue[];
}

const Actions = React.memo(({ rowData, options, addRow, deleteRow, selectedLocation, rows }: ActionsProps) => {
    const actions = useMemo(() => {
        return (
            <>
                <TooltipComponent content="Add Item">
                    <ButtonComponent
                        isText
                        rounded={false}
                        outlined={false}
                        icon="pi pi-plus"
                        className="btn-secondary btn-icon"
                        onPressButton={() => addRow(options.rowIndex)}
                    />
                </TooltipComponent>
                {rows && rows.length > 1 && (
                    <TooltipComponent content="Delete Item">
                        <ButtonComponent
                            isText
                            rounded={false}
                            outlined={false}
                            icon="pi pi-trash"
                            className="btn-warning btn-icon"
                            onPressButton={() => deleteRow(rowData.id)}
                        />
                    </TooltipComponent>
                )}
            </>
        );
    }, [rows.length, rowData, options.rowIndex, selectedLocation]);

    return <div className="flex gap-2">{actions}</div>;
});
