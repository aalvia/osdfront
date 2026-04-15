import React, { useMemo } from 'react'
import { ElementIteration } from 'shared-types'
import { ButtonComponent } from '../../../ui'
import { colors } from '../../../../../domain'
import { LandingFooterStyles } from '.'

export const useLandingFooter = () => {

    const renderButtons = useMemo(() => {
        const buttons: ElementIteration[] = [
            {
                code: '001',
                name: 'Terms and Conditions'
            },
            {
                code: '002',
                name: 'Privacy Policy'
            },
            {
                code: '003',
                name: 'Business Associate Agreement'
            }
        ]
        return (
            <div className={LandingFooterStyles.buttonsContainer}>
                {
                    buttons.map((item, index) => (
                        <ButtonComponent
                            key={`item${item.code}_${index + 1}`}
                            textButton={item.name}
                            keyButton={item.code}
                            container={{
                                textDecoration: null,
                                fontWeight: 300,
                                borderRadius: 5,
                                marginLeft: 15,
                                marginRight: 15,
                                padding: 0,
                                backgroundColor: colors.transparent,
                                color: colors.zambezi
                            }}
                            textColor={colors.alert}
                            // onPressButton={onRedirectAction}
                        />
                    ))
                }
            </div>
        )
    }, [])

    return {
        renderButtons
    }
}