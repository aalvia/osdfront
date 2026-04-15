import { LoadingComponentProps, PaletteColors } from 'shared-types'
import { colors } from "../../../../domain"

export const useLoadingHook = (props: LoadingComponentProps) => {

    const {
        container = {},
        overlayColor = PaletteColors.white,
        display = false
    } = {...props}

    const backgroundColor = `${colors[overlayColor]}50`

    return {
        display,
        container,
        backgroundColor
    }
}