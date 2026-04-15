import { Toolbar } from 'primereact/toolbar';
import React from 'react';
import { ButtonIconPosition, QueryContext, UserProfileType } from 'shared-types';
import { ButtonComponent } from 'ui_components/button.component';
import { CardComponent } from 'ui_components/card.component';
import { DataTableComponent } from 'ui_components/data-table.component';
import { colors } from 'ui_components/resources.util';
import { AccountMapProvider, useAccountingMapHook } from '.';

export const AccountingMapPage = () => {
    return (
        <AccountMapProvider>
            <AccountingMapPageChild />
        </AccountMapProvider>
    );
};

export const AccountingMapPageChild = () => {
    const {
        title,
        textGoBack,
        alert,
        sidebar,
        findData,
        renderForm,
        renderEndContent,
        renderFilters,
        dtRef,
        selectedAccounts,
        goBack,
        onPressAction,
        onPaginateGetAllAccountsMap,
        onGetAllAccountsMap,
        onCancelToken,
        validateRenderAction,
        hasPermissionProfile,
        setSelectedAccounts,
    } = useAccountingMapHook();

    return (
        <div className="mainContainer">
            <Toolbar
                start={
                    <div
                        style={{
                            display: 'flex',
                            flexDirection: 'row',
                            alignItems: 'center',
                        }}
                    >
                        <ButtonComponent
                            textButton={textGoBack}
                            rounded={false}
                            onPressButton={goBack}
                            icon="pi pi-arrow-left"
                            iconPos={ButtonIconPosition.left}
                            className="btn-white btn-icon"
                            container={{
                                borderRadius: 5,
                            }}
                        />
                    </div>
                }
                end={renderEndContent}
                style={{
                    backgroundColor: colors.transparent,
                    paddingLeft: 0,
                    paddingRight: 0,
                }}
            />
            <CardComponent className="mainContainer">
                <DataTableComponent
                    dataKey="idAccountClient"
                    tableRef={dtRef}
                    loading={findData?.loadingsRef?.current?.find}
                    paginate={findData?.loadingsRef?.current?.page}
                    data={findData?.getDataList?.()}
                    onPaginate={onPaginateGetAllAccountsMap}
                    headerRowFields={['nameClient', 'oName', 'l0Name', 'l1Name', 'l2Name']}
                    headerRowLabels={['Client', 'Source', 'Parent', 'Child', 'GChild']}
                    onPressAction={onPressAction}
                    classNameContainer="mainContainer"
                    className="unstyle-data-table os-data-table-selectable"
                    enableActions
                    enableSearch={false}
                    enableCreate
                    renderHeader={renderFilters}
                    validateRenderAction={validateRenderAction}
                    title={title}
                    excludeHeaderRowFields={
                        hasPermissionProfile([UserProfileType.SPAU, UserProfileType.OSDA]) ? [] : ['nameClient']
                    }
                    excludeHeaderRowLabels={
                        hasPermissionProfile([UserProfileType.SPAU, UserProfileType.OSDA]) ? [] : ['Client']
                    }
                    container={{
                        padding: 0,
                        flex: 1,
                    }}
                    onCancelRequest={() => onCancelToken(QueryContext.getAllAccountsMap)}
                    onRetryRequest={onGetAllAccountsMap}
                    emptyReason={findData?.emptyMessage}
                    tableStyles={{ tableLayout: 'fixed', minWidth: '50rem' }}
                    enableLocalSort={true}
                    selectionMode="multiple"
                    selectedItems={selectedAccounts}
                    onChangeSelectedItems={setSelectedAccounts}
                />
            </CardComponent>
            {sidebar.renderSidebarConfirm(renderForm)}
            {alert.renderAlert}
        </div>
    );
};
