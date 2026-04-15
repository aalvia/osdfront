import React from 'react';
import { ButtonIconPosition, EnableAllProviderConnectionComponentProps, IconFamily } from 'shared-types';
import { useEnableAllProviderConnectionHook } from '.';
import { colors } from '../../../../../domain';
import { ButtonComponent, IconComponent } from '../../../ui';

export const EnableAllProviderConnectionComponent = (props: EnableAllProviderConnectionComponentProps) => {

    const {
        alertFactor,
        submitData,
        onPressButton
    } = useEnableAllProviderConnectionHook(props)

    return (
        <>
            <ButtonComponent
                textButton={'Enable all api'}
                rounded={false}
                onPressButton={onPressButton}
                icon={
                    <IconComponent
                        family={IconFamily.feather}
                        name='FiCheckSquare'
                        color={colors.white}
                        container={{
                            padding: 0,
                            marginRight: 5
                        }}
                    />
                }
                iconPos={ButtonIconPosition.right}
                className='btn-secondary btn-icon'
                loading={submitData?.loadingsRef?.current?.find}
                container={{
                    borderRadius: 5
                }}
            />
            {alertFactor.renderAlert}
        </>
    );
}