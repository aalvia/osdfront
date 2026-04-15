import React from 'react';
import { ButtonIconPosition } from 'shared-types';
import { ContractField } from 'shared-types-product';
import { ButtonComponent, CardComponent, FormComponent } from 'ui-components';

import { useContractFormHook } from './contract.hook';

export const ContractForm = (props: Record<string, any>) => {
    const {
        formRef,
        fieldsRef,
        submitText,
        canAddRules,
        contractInfo,
        createUpdateData,
        addContractRuleLabel,
        setFields,
        onAddRule,
        handleSubmit,
    } = useContractFormHook(props);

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
                    onChangeField={setFields}
                    fields={fieldsRef.current}
                    containerStyle={{
                        padding: 0,
                        flexGrow: 1,
                        width: '100%',
                        display: 'contents',
                    }}
                    renderBottomSubmitForm={() => (
                        <div
                            style={{
                                display: 'flex',
                                justifyContent: 'end',
                                marginTop: 'auto',
                            }}
                        >
                            <ButtonComponent
                                rounded={false}
                                icon="pi pi-plus"
                                textButton={submitText}
                                onPressButton={handleSubmit}
                                container={{ borderRadius: 5 }}
                                iconPos={ButtonIconPosition.left}
                                className="btn-secondary btn-icon"
                                loading={createUpdateData.loadingsRef.current.find}
                            />
                        </div>
                    )}
                    handlerSubmitContainer={{
                        paddingLeft: 10,
                        paddingRight: 10,
                    }}
                    loadingView={createUpdateData.loadingsRef.current.find || contractInfo.loadingsRef.current.find}
                    renderTopFieldComponent={(field) =>
                        field.field === ContractField.Rules ? (
                            <div
                                style={{
                                    display: 'flex',
                                    justifyContent: 'end',
                                    marginTop: 10,
                                }}
                            >
                                <ButtonComponent
                                    isText
                                    rounded={false}
                                    icon="pi pi-plus"
                                    disable={!canAddRules}
                                    onPressButton={onAddRule}
                                    container={{ borderRadius: 5 }}
                                    textButton={addContractRuleLabel}
                                    iconPos={ButtonIconPosition.left}
                                    className="btn-secondary btn-icon"
                                />
                            </div>
                        ) : null
                    }
                />
            </CardComponent>
        </div>
    );
};
