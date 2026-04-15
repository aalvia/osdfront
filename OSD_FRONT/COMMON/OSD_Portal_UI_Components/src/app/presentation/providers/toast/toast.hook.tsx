import { generateUuid } from "library-generic";
import React from 'react';
import { Bounce, toast, ToastOptions as TOp } from 'react-toastify';
import {
    IconFamily,
    ResponseCodeDB,
    ToastActionId,
    ToastData,
    ToastNotificationComponentProps,
    ToastOptions,
    ToastPosition,
    ToastStatus,
    ToastTheme
} from 'shared-types';
import { colors } from "../../../domain";
import { IconComponent, ToastNotificationComponent } from "../../components";
import { usePartial } from "../../hooks";

const TOAST_DEFAULT_CONFIG: ToastOptions = {
    position: ToastPosition.topRight,
    autoClose: 5000,
    hideProgressBar: false,
    closeOnClick: false,
    pauseOnHover: false,
    draggable: true,
    progress: undefined,
    theme: ToastTheme.light,
    transition: Bounce,
    pauseOnFocusLoss: true
}

export const useToastHook = () => {

    const hideToast = (id: ToastActionId | string) => {
        if (toast.isActive(id)) toast.dismiss?.(id)
    }

    const handleHideToast = usePartial(hideToast, []);

    const clearToast = () => {
        toast.dismiss()
    }

    const renderCloseIcon = (id: ToastActionId | string, type: ToastStatus) => {
        return (
            <div onClick={handleHideToast(id)} style={{ height: 17, padding: 5, cursor: 'pointer' }}>
                <i className={`pi pi-times toast-btn-close-${type}`}></i>
            </div>
        )
    }

    const getIconProps = (type: ToastStatus) => {
        let color = undefined
        let icon = undefined
        switch (type) {
            case ToastStatus.success:
                color = colors.darkgreen
                icon = 'FaCircleCheck'
                break;
            case ToastStatus.warn:
                color = colors.goldenrod
                icon = 'FaCircleExclamation'
                break;
            case ToastStatus.error:
                color = colors.darkred
                icon = 'FaCircleXmark'
                break;
            default:
                color = colors.darkblue
                icon = 'FaCircleInfo'
                break;
        }
        return { color, icon }
    }

    const showToast = (data: ToastData, options?: ToastOptions) => {
        if (!data?.subtitle) return null
        if (!data?.id) data.id = generateUuid()
        let type = data?.type ?? ToastStatus.info
        if (data?.resultCode in ResponseCodeDB) {
            switch (data.resultCode) {
                case ResponseCodeDB.success:
                    type = ToastStatus.success
                    break;
                case ResponseCodeDB.warning:
                    type = ToastStatus.warn
                    break;
                case ResponseCodeDB.error:
                    type = ToastStatus.error
                    break;
                default:
                    type = ToastStatus.error
                    break;
            }
        }
        data['type'] = type
        const { color, icon } = getIconProps(data.type)
        options = {
            ...TOAST_DEFAULT_CONFIG,
            ...options,
            className: `toast-${data.type}`,
            closeButton: renderCloseIcon(data.id, data.type),
            toastId: data.id,
            icon: <IconComponent family={IconFamily.fontAwesome6} name={icon} color={color} size={25} container={{ paddingRight: 10 }} />,
            data
        }
        toast[data.type]((props) => <ToastNotificationComponent {...props as ToastNotificationComponentProps} />, options as TOp) as ToastActionId
        return data.id
    };

    return {
        showToast,
        hideToast,
        clearToast
    }
}