import React from 'react';
import { DeductionsDetailsProps } from 'shared-types-product';
import { CardComponent, FormComponent } from 'ui-components';

import { useDeductionsHook } from './deductions.hook';

export const DeductionsForm = (props: DeductionsDetailsProps) => {
    const {
        formRef,
        fieldsRef,
        saveInfo,
        typesInfo,
        locationsInfo,
        initLoadingRef,
        onChangeFormTable,
        renderBottomButtons,
    } = useDeductionsHook(props);

    return (
        <div className="mainContainer" style={{ height: 'calc(100% - 45px)' }}>
            <CardComponent
                shadowContentClass={null}
                className="mainContainer"
                container={{
                    overflowY: 'auto',
                    overflowX: 'hidden',
                }}
            >
                <FormComponent
                    ref={formRef}
                    fields={fieldsRef.current}
                    onChangeField={onChangeFormTable}
                    handlerSubmitContainer={{ paddingLeft: 10, paddingRight: 10 }}
                    renderBottomSubmitForm={() => (props.canEdit ? renderBottomButtons : <></>)}
                    loadingView={
                        saveInfo.loadingsRef.current.find ||
                        typesInfo.loadingsRef.current.find ||
                        locationsInfo.loadingsRef.current.find ||
                        initLoadingRef.current
                    }
                    containerStyle={{
                        padding: 0,
                        flexGrow: 1,
                        width: '100%',
                        display: 'contents',
                    }}
                />
            </CardComponent>
        </div>
    );
};
