import { PasswordHintComponentProps } from 'shared-types';
import { usePasswordHintHook } from '.';

export const PasswordHintComponent = (props: PasswordHintComponentProps) => {

    const {
        enterprisePolicies,
        renderPolicies
    } = usePasswordHintHook(props)

    if (enterprisePolicies?.existDataList?.()) {
        return renderPolicies
    }

    return null
}