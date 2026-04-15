
import React from 'react';
import { CardComponent } from 'ui_components/card.component';
import { DataTableComponent } from 'ui_components/data-table.component';
import { DataTableResourceProfileAction, useResourcesProfileHook } from '.';
import { IconComponent } from 'ui_components/icon.component';
import { IconFamily } from 'shared-types';
import { colors } from 'ui_components/resources.util';

export const ResourcesProfilePage = () => {

    const {        
        title,
        alert,
        findData,
        filterSearch,
        sidebar,
        renderForm,
        onPressAction,
        onCancelGetAllChildrenByModule,
        onGetAllChildrenByModule,
        renderBodyValue,
        renderFilters,
        validateRenderAction
    } = useResourcesProfileHook()

    return (
        <div className='mainContainer'>
            <CardComponent className='mainContainer'>
                <DataTableComponent
                    loading={findData?.loadingsRef?.current?.find}
                    data={findData?.getDataList?.()}
                    headerRowFields={['name', 'url', 'icon', 'asset']}
                    headerRowLabels={['Name', 'Url', 'Icon', 'Asset']}
                    onPressAction={onPressAction}
                    classNameContainer='mainContainer'
                    className='unstyle-data-table'
                    enableActions
                    renderBodyValue={renderBodyValue}
                    renderHeader={renderFilters}
                    enableSearch={false}
                    enableDelete={false}
                    enableEdit={false}
                    enableCreate={false}
                    title={title}
                    enableCreatedAt={false}
                    container={{
                        flex: 1,
                        padding: 0
                    }}
                    onCancelRequest={onCancelGetAllChildrenByModule}
                    onRetryRequest={onGetAllChildrenByModule}
                    emptyReason={findData?.emptyMessage}
                    search={filterSearch}
                    filterFields={['name']}
                    moreActionItems={[
                        {
                            code: DataTableResourceProfileAction.createChild,
                            name: 'Add Child',
                            extraData: {
                                icon: <IconComponent family={IconFamily.feather} name='FiPlus' />
                            },
                            active: true
                        },
                        {
                            code: DataTableResourceProfileAction.updateChild,
                            name: 'Edit Child',
                            extraData: {
                                icon: <IconComponent family={IconFamily.feather} name='FiEdit3' />
                            },
                            active: true
                        },
                        {
                            code: DataTableResourceProfileAction.deleteChild,
                            name: 'Edit Child',
                            extraData: {
                                icon: <IconComponent family={IconFamily.feather} name='FiTrash2' color={colors.warning} />
                            },
                            active: true
                        }
                    ]}
                    validateRenderAction={validateRenderAction}
                    actionContentStyles={{
                        justifyContent: 'right'
                    }}
                />
            </CardComponent>
            {
                sidebar.renderSidebarConfirm(
                    renderForm
                )
            }
            { alert.renderAlert }
        </div>
    );
}