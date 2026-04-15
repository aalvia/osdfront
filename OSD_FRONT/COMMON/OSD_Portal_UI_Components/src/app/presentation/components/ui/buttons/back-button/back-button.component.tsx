import React from 'react';
import { ButtonComponentProps, IconFamily } from 'shared-types';
import { BackButtonStyles, useBackButtonHook } from '.';
import { ButtonComponent } from '..';
import { IconComponent } from '../../icon';

export const BackButtonComponent = (props: ButtonComponentProps) => {

    const {
        textButton,
        onPress
    } = useBackButtonHook(props)

    return (
        <div className={BackButtonStyles.btnBack}>
            <ButtonComponent
                container={{
                    fontWeight: 400,
                    padding: 0,
                    borderRadius: 5
                }}
                isLink
                rounded={false}
                onPressButton={onPress}
            >
                <div className={`${BackButtonStyles.btnContainer}`}>
                    <IconComponent family={IconFamily.fontAwesome6} name='FaArrowLeft' />
                    <span className={BackButtonStyles.btnBackText}>{textButton}</span>
                </div>
            </ButtonComponent>
        </div>
    );
}