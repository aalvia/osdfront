import { Column } from 'primereact/column';
import { DataTable } from 'primereact/datatable';
import React from 'react';
import { useDataTableEditableHook } from '.';
import { DataTableEditableComponentProps } from 'shared-types';

export const DataTableEditableComponent = (props: DataTableEditableComponentProps) => {
    const {
        rows,
        footerGroup,
        alertVendor,
        loading,
        renderAccountBody,
        renderDebitBody,
        renderCreditBody,
        renderLocationBody,
        renderVendorBody,
        renderDescriptionBody,
        renderMemoBody,
        renderActionsBody
    } = useDataTableEditableHook(props)

    return ( 
        <div className="mainContainer" style={{ height: "100%" }}>
            <DataTable 
                value={rows} 
                editMode="cell"
                className={`data-table journal-editable-table`}
                scrollable
                scrollHeight="flex"
                footerColumnGroup={footerGroup}
                loading={loading} >
                <Column 
                    field="account" 
                    header="Account" 
                    body={renderAccountBody}
                    style={{ width: 200 }}
                />

                <Column 
                    field="location" 
                    header="Location" 
                    body={renderLocationBody}
                    style={{ width: 200 }}
                />

                <Column 
                    field="vendor" 
                    header="Vendor" 
                    body={renderVendorBody}
                    style={{ width: 150 }}
                />

                <Column 
                    field="txnDescription" 
                    header="Txn Description" 
                    body={renderDescriptionBody}
                    style={{ minWidth: 150 }}
                />

                <Column 
                    field="memo" 
                    header="Memo" 
                    body={renderMemoBody}
                    style={{ minWidth: 150 }}
                />
                
                <Column 
                    field="debit" 
                    header="Debit" 
                    body={renderDebitBody}
                    style={{ minWidth: 150 }}
                />
                
                <Column 
                    field="credit" 
                    header="Credit" 
                    body={renderCreditBody}
                    style={{ minWidth: 150 }}
                />

                <Column 
                    header="Actions" 
                    body={renderActionsBody}
                    style={{ minWidth: 100 }}
                    frozen
                    alignFrozen="right"
                />
            </DataTable>
            {alertVendor.renderAlert}
        </div>
    );
}