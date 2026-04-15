import { useContext } from "react"
import { DictionaryContext } from "../../../providers"

export const useAuthCardHook = (props: any) => {

    const {
        getLabelLanguage
    } = useContext(DictionaryContext)

    const {
        descriptionLogo
    } = getLabelLanguage('uiComponents.authCard')

    const {
        children
    } = {...props}

    return {
        children,
        descriptionLogo
    }
}