import { Toolbar } from 'primereact/toolbar';
import React from 'react';
import { DataTableJournalAction, IconFamily } from 'shared-types';
import { CardComponent } from 'ui_components/card.component';
import { DataTableComponent } from 'ui_components/data-table.component';
import { IconComponent } from 'ui_components/icon.component';
import { colors } from 'ui_components/resources.util';
import { useJournalHook } from '.';
import { JournalDetailsPage } from '../journal-details';

export const JournalPage = () => {
    const {
        renderEndContent,
        alert,
        sidebar,
        renderForm,
        settingAlert,
        settingSidebar,
        renderSettingForm,
        findData,
        journalDetailsView,
        renderFilters,
        onPressAction,
        onChangeJournalDetailView,
        renderBodyValue,
        validateRenderAction
    } = useJournalHook()

    if (journalDetailsView) {
        return (
            <JournalDetailsPage
                journal={journalDetailsView}
                setJournal={onChangeJournalDetailView} />
        );
    }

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
                    //paginate={findData?.loadingsRef?.current?.page}
                    data={findData?.getDataList?.()}
                    headerRowFields={['jeDate', 'total', 'author', 'nameBook', 'description']}
                    headerRowLabels={['Entry Date', 'Total', 'Author', 'Book', 'Description']}
                    onPressAction={onPressAction}
                    classNameContainer='mainContainer'
                    className='unstyle-data-table'
                    enableActions={true}
                    enableSearch={false}
                    renderHeader={renderFilters}
                    renderBodyValue={renderBodyValue}
                    validateRenderAction={validateRenderAction}
                    onRowClick={(e) => onChangeJournalDetailView(e?.data)}
                    title={'Journal Entries'}
                    container={{
                        padding: 0,
                        flex: 1
                    }}
                    moreActionItems={[
                        {
                            code: DataTableJournalAction.download,
                            name: 'Generate Journal',
                            extraData: {
                                icon: <IconComponent family={IconFamily.feather} name='FiDownload' />
                            },
                            active: true
                        }
                    ]}
                    actionButtonLabels={{ update: 'Update Header' }}
                />
            </CardComponent>
            {
                sidebar.renderSidebarConfirm(
                    renderForm
                )
            }
            {
                settingSidebar.renderSidebarConfirm(
                    renderSettingForm
                )
            }
            {alert.renderAlert}
            {settingAlert.renderAlert}
        </div>
    );
}