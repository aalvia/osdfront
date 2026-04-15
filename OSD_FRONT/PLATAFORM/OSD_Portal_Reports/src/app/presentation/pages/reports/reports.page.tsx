import { Toolbar } from 'primereact/toolbar';
import React from 'react';
import { DataTableReportsAction, IconFamily, UserProfileType } from 'shared-types';
import { CardComponent } from 'ui_components/card.component';
import { DataTableComponent } from 'ui_components/data-table.component';
import { IconComponent } from 'ui_components/icon.component';
import { colors } from 'ui_components/resources.util';
import { useReportsHook } from '.';

export const ReportsPage = () => {
    const {
        renderEndContent,
        alert,
        sidebar,
        renderForm,
        findData,
        sidebarReport,
        renderFormReport,
        renderFilters,
        onPressAction,
        validateRenderAction,
        onPaginateGetReportsTemplates,
        hasPermissionProfile
    } = useReportsHook()

    return ( 
        <div className="mainContainer">
            <Toolbar
                end={renderEndContent}
                style={{
                    backgroundColor: colors.transparent,
                    paddingLeft: 0,
                    paddingRight: 0
                }}
            />
            <CardComponent className='mainContainer'>
                <DataTableComponent
                    loading={findData?.loadingsRef?.current?.find}
                    paginate={findData?.loadingsRef?.current?.page}
                    data={findData.getDataList()}
                    onPaginate={onPaginateGetReportsTemplates}
                    headerRowFields={['clientName', 'name', 'fileName']}
                    headerRowLabels={['Client', 'Name', 'Excel File']}
                    excludeHeaderRowFields={hasPermissionProfile([UserProfileType.SPAU, UserProfileType.OSDA]) ? [] : ['clientName']}
                    excludeHeaderRowLabels={hasPermissionProfile([UserProfileType.SPAU, UserProfileType.OSDA]) ? [] : ['Client']}
                    onPressAction={onPressAction}
                    classNameContainer='mainContainer'
                    className='unstyle-data-table'
                    enableActions={true}
                    enableSearch={false}
                    renderHeader={renderFilters}
                    validateRenderAction={validateRenderAction}
                    title={'Reports'}
                    container={{
                        padding: 0,
                        flex: 1
                    }}
                    moreActionItems={[
                        {
                            code: DataTableReportsAction.download,
                            name: 'Download Template',
                            extraData: {
                                icon: <IconComponent family={IconFamily.feather} name='FiDownload' />
                            },
                            active: true
                        },
                        {
                            code: DataTableReportsAction.createReport,
                            name: 'Create Report',
                            extraData: {
                                icon: <IconComponent family={IconFamily.feather} name='FiClipboard' />
                            },
                            active: true
                        }
                    ]}
                />
            </CardComponent>
            {sidebar.renderSidebarConfirm(renderForm)}
            {sidebarReport.renderSidebarConfirm(renderFormReport)}
            {alert.renderAlert}
        </div>
    );
}