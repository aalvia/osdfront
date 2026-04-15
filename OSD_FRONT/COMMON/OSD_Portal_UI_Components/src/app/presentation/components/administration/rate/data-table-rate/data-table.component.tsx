import { consoleLog } from 'library-generic';
import { Column } from 'primereact/column';
import { DataTable } from 'primereact/datatable';
import { InputNumber } from 'primereact/inputnumber';
import { InputText } from 'primereact/inputtext';
import React, { useState } from 'react';
import { AlertAction, IconFamily, PaletteColors } from 'shared-types';
import { colors } from '../../../../../domain/utils/resources.util';
import { useAlertConfirmHook } from '../../../../hooks';
import { ButtonComponent, CardComponent, IconComponent } from '../../../ui';
import { useDataTableRate } from '../data-table-rate/data-table-rate.hook';
import { DropdownRateComponent } from '../dropdown-rate/dropdown-rate.component';

export default function DataTableRateComponent({ props, list }) {
    const { getRatesData, onRowEditComplete, onRowDeleteComplete } = useDataTableRate({ props });

    const onCloseAlert = (action: AlertAction, data) => {
        if (action === AlertAction.confirm) {
            data?.extraData?.action?.();
        }
    };
    const alert = useAlertConfirmHook({ onClose: onCloseAlert });

    const onPressAction = (rowData) => {
        const tint = colors.warning as PaletteColors;
        consoleLog('tint', tint);
        alert.onChangeDisplay(true, {
            title: '',
            message: (
                <div className="alert-custom-message-container">
                    <p className="alert-custom-text">Do you agree to delete the record?</p>
                </div>
            ),
            subMessage: 'This action cannot be reversed',
            color: tint,
            icon: <IconComponent family={IconFamily.fontAwesome6} name="FaCircleExclamation" color={tint} size={25} />,
            extraData: {
                colorClassName: 'warning',
                action: () => onRowDeleteComplete(rowData),
            },
        });
    };

    const [editingRow, setEditingRow] = useState(null);
    const textEditor = (options) => (
        <InputText value={options.value} onChange={(e) => options.editorCallback(e.target.value)} />
    );

    const numberEditor = (options) => (
        <InputNumber
            value={options.value ?? 0}
            onValueChange={(e) => {
                const newValue = e.value ?? 0;
                options.editorCallback(newValue);
            }}
            onKeyDown={(e) => {
                if (e.key === '-' || e.code === 'Minus') {
                    e.preventDefault();
                }
            }}
            mode="currency"
            currency="USD"
            locale="en-US"
        />
    );
    const handleValidatedInput = (e, callback) => {
        const newValue = e.value ?? 0;
        const digitCount = newValue.toString().replace('.', '').length;

        if (digitCount > 4 || newValue > 100) return;

        callback(newValue);
    };

    const handleKeyDownLimit = (e, currentValue) => {
        const allowedKeys = ['Backspace', 'Delete', 'ArrowLeft', 'ArrowRight', 'Tab'];

        if (allowedKeys.includes(e.key)) return;

        // Bloquear negativo
        if (e.key === '-' || e.code === 'Minus') {
            e.preventDefault();
            return;
        }

        // Permitir números y punto
        if (!/^[0-9.]$/.test(e.key)) {
            e.preventDefault();
            return;
        }

        const input = e.target;
        const value = input.value ?? '';
        const selectionStart = input.selectionStart ?? value.length;
        const selectionEnd = input.selectionEnd ?? value.length;

        const simulated = value.slice(0, selectionStart) + e.key + value.slice(selectionEnd);

        const digitCount = simulated.replace('.', '').length;
        const numericValue = parseFloat(simulated);

        if (digitCount > 4 || numericValue > 100) {
            e.preventDefault();
        }
    };

    const numberPerEditor = (options) => (
        <InputNumber
            value={options.value ?? 0}
            onValueChange={(e) => handleValidatedInput(e, options.editorCallback)}
            onKeyDown={(e) => handleKeyDownLimit(e, options.value)}
            mode="decimal"
            suffix="%"
        />
    );

    const formatCurrency = (value) => {
        const numberValue = Number(value);
        if (isNaN(numberValue)) return '';
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        }).format(numberValue);
    };

    const onRowEditInit = (event) => {
        setEditingRow(event.index);
    };

    const onRowEditSave = (event) => {
        setEditingRow(null);
    };

    const onRowEditCancel = (event) => {
        setEditingRow(null);
    };

    return (
        <CardComponent className="mainContainer" container={{ height: '100%', paddingLeft: '5px', paddingRight: '5px' }}>
            <DropdownRateComponent props={list} />
            <DataTable
                value={getRatesData}
                editMode="row"
                dataKey="idRate"
                onRowEditComplete={onRowEditComplete}
                onRowEditInit={onRowEditInit}
                onRowEditSave={onRowEditSave}
                onRowEditCancel={onRowEditCancel}
                tableStyle={{ minWidth: '80rem' }}
                scrollable
                scrollHeight="flex"
                className="data-table"
            >
                {!getRatesData.some(
                    (data) => data.nameExternalEnterprise === null || data.nameExternalEnterprise === ''
                ) && <Column field="nameExternalEnterprise" header="Client" />}
                <Column field="name" header="Name" editor={textEditor} />
                <Column field="description" header="Description" editor={textEditor} style={{ maxWidth: '300px' }} />

                <Column
                    field="costPerMobile"
                    header="Cost Per Mobile"
                    body={(rowData) => formatCurrency(rowData.costPerMobile)}
                />
                <Column
                    field="costPerLocation"
                    header="Cost Per Location"
                    editor={numberEditor}
                    body={(rowData) => formatCurrency(rowData.costPerLocation)}
                />

                <Column field="costPerUser" header="Cost Per User" body={(rowData) => formatCurrency(rowData.costPerUser)} />
                <Column field="discount" header="Discount" editor={numberPerEditor} />

                <Column rowEditor headerStyle={{ width: '2rem' }} />

                {editingRow === null && (
                    <Column
                        className="px-0"
                        header=""
                        body={(rowData) => (
                            <ButtonComponent
                                icon="pi pi-trash"
                                className="p-button-rounded p-button-danger p-button-sm p-button-text p-0"
                                onPressButton={() => onPressAction(rowData)}
                            />
                        )}
                        headerStyle={{ width: '1rem' }}
                    />
                )}
            </DataTable>
            {alert.renderAlert}
        </CardComponent>
    );
}
