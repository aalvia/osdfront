import { useMemo } from 'react'
import { ToastNotificationComponentProps, ToastStatus } from 'shared-types'
import { colors } from '../../../../../domain'
export const useToastNotificationHook = (props: ToastNotificationComponentProps) => {

    const {
        data
    } = {...props}

    const colorStatus = useMemo(() => {
        let auxColor = undefined
        switch (data?.type) {
            case ToastStatus.success:
                auxColor = colors.darkgreen
                break;
            case ToastStatus.warn:
                auxColor = colors.goldenrod
                break;
            case ToastStatus.error:
                auxColor = colors.darkred
                break;
            default:
                auxColor = colors.darkblue
                break;
        }
        return auxColor
    }, [
        data?.type
    ])

    return {
        colorStatus,
        data
    }
}