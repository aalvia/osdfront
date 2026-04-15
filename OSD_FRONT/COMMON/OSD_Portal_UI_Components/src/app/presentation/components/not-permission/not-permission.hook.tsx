import { useContext } from 'react'
import { NotPermissionComponentProps } from 'shared-types'
import { DictionaryContext } from '../../providers'

export const useNotPermissionHook = (props: NotPermissionComponentProps) => {

    const {
        getLabelLanguage
    } = useContext(DictionaryContext)

    const {
        title,
        message
    } = getLabelLanguage('uiComponents.notPermission')

    return {
        title,
        message
    }
}