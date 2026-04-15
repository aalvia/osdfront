import { ButtonComponentProps, ButtonIconPosition, ButtonSize } from 'shared-types'
import { useNavigation } from 'library-generic'
export const useBackButtonHook = (props: ButtonComponentProps) => {

    const {
        goBack
    } = useNavigation()

    const {
        keyButton = 'custom_button',
        container = {},
        textButton = 'Go back',
        isLink,
        icon,
        iconPos = ButtonIconPosition.left,
        loading,
        disable,
        raised,
        rounded = true,
        isText,
        outlined,
        badge,
        size = ButtonSize.lg,
        children,
        onPressButton
    } = { ...props }

    const onPress = () => {
        goBack?.()
        onPressButton?.(keyButton)
    }

    return {
        container,
        textButton,
        isLink,
        icon,
        iconPos,
        loading,
        disable,
        raised,
        rounded,
        isText,
        outlined,
        badge,
        size,
        children,
        onPress
    }
}