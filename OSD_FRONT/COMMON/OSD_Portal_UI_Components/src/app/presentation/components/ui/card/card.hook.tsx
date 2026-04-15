import { CardComponentProps } from 'shared-types'

export const useCardHook = (props: CardComponentProps) => {

    const {
        children,
        className = '',
        container = {},
        shadowContentClass = 'shadowContent'
    } = {...props}

    return {
        className,
        children,
        container,
        shadowContentClass
    }
}