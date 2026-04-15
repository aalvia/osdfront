import React, { useCallback, useContext, useMemo } from 'react';
import { IconFamily, PasswordHintComponentProps } from 'shared-types';
import { PasswordHintStyles } from '.';
import { colors } from '../../../../domain';
import { PortalContext } from '../../../providers';
import { IconComponent } from '../../ui';

export const usePasswordHintHook = (props: PasswordHintComponentProps) => {

    const {
        hints
    } = {...props}

    const {
        enterprisePolicies
    } = useContext(PortalContext)

    const getColorByHint = useCallback((hint: string) => {
        if (!hints || hints.length > enterprisePolicies.getDataList().length) {
            return colors.whiteBack;
        }
        const isHintPresent = hints.some(
            (item) => item?.trim()?.toLowerCase() === hint?.trim()?.toLowerCase()
        );
        return isHintPresent ? colors.whiteBack : colors.success;
    }, [
        hints,
        enterprisePolicies?.dataRef?.current
    ]);
    
    

    const renderPolicies = useMemo(() => {
        const policies = enterprisePolicies.getDataList()
        return (
            <div>
                {
                    policies.map((item, index) => (
                        <div className={PasswordHintStyles.container} key={`renderPolicies_${index + 1}`}>
                            <IconComponent
                                family={IconFamily.fontAwesome6}
                                name='FaCircleCheck'
                                size={12}
                                color={getColorByHint(item.label)}
                                container={{
                                    paddingRight: 10
                                }}
                            />
                            <div>{item.label}</div>
                        </div>
                    ))
                }
            </div>
        )
    }, [
        enterprisePolicies?.dataRef?.current,
        hints
    ])

    return {
        enterprisePolicies,
        renderPolicies
    }
}