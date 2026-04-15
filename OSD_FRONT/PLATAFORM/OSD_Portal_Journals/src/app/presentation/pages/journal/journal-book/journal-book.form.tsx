import React from 'react'
import { useJournalBookHook } from '.';
import { CardComponent } from 'ui_components/card.component';
import { FormComponent } from 'ui_components/form.component';
import { ButtonComponent } from 'ui_components/button.component';
import { ButtonIconPosition, UserProfileType } from 'shared-types';
import { DataTableComponent } from 'ui_components/data-table.component';
import { BookField } from '../journal.enum';
export const JournalBookForm = () => {

    const {
        title,
        nameLabel,
        codeLabel,
        descriptionLabel,
        clientLabel,
        statusLabel,
        formRef,
        submitText,
        fieldsRef,
        createUpdateData,
        loadingData,
        findData,
        formTableRef,
        alert,
        onChangeField,
        handlerSubmit,
        validateRenderAction,
        onPressAction,
        onChangeForm,
        onPaginateGetAllJournalBooks,
        hasPermissionProfile,
        renderFilters
    } = useJournalBookHook()

    return (
        <div style={{ height: '100%' }} className='mainContainer'>
            <CardComponent
                shadowContentClass={null}
                className='mainContainer'
                container={{
                    overflow: 'hidden'
                }}
            >
                <FormComponent
                    ref={formRef}
                    fields={fieldsRef.current}
                    containerStyle={{
                        padding: 0,
                        width: '100%',
                    }}
                    rowStyles={{
                        padding: '0 0.4rem'
                    }}
                    renderHeaderForm={() => (
                        <div style={{ padding: '0 0.5rem' }}>
                            <strong>{title}</strong>
                        </div>
                    )}
                    renderBottomSubmitForm={() => (
                        <div style={{
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            marginTop: 'auto',
                            padding: '0.5rem 0',
                        }} className='sm:flex'>
                            <div style={{ padding: '0 0.4rem' }} className='xs-custom:block sm-custom:hidden xs-custom:w-full sm-custom:w-max-7'>
                                <ButtonComponent
                                    textButton={submitText}
                                    rounded={false}
                                    onPressButton={() => handlerSubmit()}
                                    icon='pi pi-plus'
                                    iconPos={ButtonIconPosition.left}
                                    loading={createUpdateData?.loadingsRef?.current?.find}
                                    className='btn-secondary btn-icon'
                                    container={{
                                        borderRadius: 5,
                                        width: '100%'
                                    }}
                                />
                            </div>
                            { renderFilters }
                            <div style={{ padding: '0 0.4rem' }} className='xs-custom:hidden sm-custom:block xs-custom:w-full sm-custom:w-max-7'>
                                <ButtonComponent
                                    textButton={submitText}
                                    rounded={false}
                                    onPressButton={() => handlerSubmit()}
                                    icon='pi pi-plus'
                                    iconPos={ButtonIconPosition.left}
                                    loading={createUpdateData?.loadingsRef?.current?.find}
                                    className='btn-secondary btn-icon'
                                    container={{
                                        borderRadius: 5,
                                        width: '100%'
                                    }}
                                />
                            </div>
                        </div>
                    )}
                    onChangeField={onChangeField}
                    handlerSubmitContainer={{
                        paddingLeft: 10,
                        paddingRight: 10
                    }}
                    loadingView={loadingData?.loadingsRef?.current?.find}
                />
                <DataTableComponent
                    loading={
                        findData?.loadingsRef?.current?.find ||
                        createUpdateData?.loadingsRef?.current?.find
                    }
                    data={formTableRef.current}
                    validateRenderAction={validateRenderAction}
                    paginate={findData?.loadingsRef?.current?.page}
                    onPaginate={onPaginateGetAllJournalBooks}
                    container={{
                        padding: 0,
                        flex: 1
                    }}
                    headerRowFields={[BookField.client, BookField.code, BookField.name, BookField.description, BookField.status]}
                    headerRowLabels={[clientLabel, codeLabel, nameLabel, descriptionLabel, statusLabel]}
                    headerMinWidth={[150, 150, 150, 150, 100]}
                    enableActions
                    enableSearch={false}
                    enableView={false}
                    enableHeader={false}
                    className='unstyle-data-table'
                    classNameContainer='mainContainer'
                    actionContentStyles={{
                        justifyContent: 'right'
                    }}
                    form
                    onPressAction={onPressAction}
                    onChangeForm={onChangeForm}
                    excludeHeaderRowLabels={hasPermissionProfile([UserProfileType.SPAU, UserProfileType.OSDA]) ? [] : [clientLabel]}
                    excludeHeaderRowFields={hasPermissionProfile([UserProfileType.SPAU, UserProfileType.OSDA]) ? [] : [BookField.client]}
                />
            </CardComponent>
            { alert.renderAlert }
        </div>
    );
}