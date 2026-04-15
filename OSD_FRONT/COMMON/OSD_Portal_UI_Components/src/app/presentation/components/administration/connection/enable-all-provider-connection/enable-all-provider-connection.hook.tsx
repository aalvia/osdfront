import { ConnectionController, consoleLog } from "library-generic"
import React, { useContext } from 'react'
import {
    AlertAction,
    EnableAllProviderConnectionComponentProps,
    EnableIntegrationProviderRequest,
    GenericResponse,
    PaletteColors,
    ResponseCodeDB,
    ToastActionId,
    TypeLoading,
    UserProfileType
} from "shared-types"
import { colors } from '../../../../../domain'
import { useActivePermission, useAlertConfirmHook, useLoadingData } from '../../../../hooks'
import { ToastContext } from '../../../../providers'
import { AuthenticationFactorComponent } from "../../../auth"

const toastId = ToastActionId.enableAllProviderConnection

export const useEnableAllProviderConnectionHook = (props: EnableAllProviderConnectionComponentProps) => {

    const {
        idExternalEnterprise,
        idProvider,
        callback
    } = { ...props }

    const {
        hasPermissionProfile
    } = useActivePermission()

    const {
        showToast
    } = useContext(ToastContext)

    const submitData = useLoadingData({ dataKey: 'data' })

    const onCloseAlert = (action: AlertAction, data: any) => {
        switch (action) {
            case AlertAction.confirm:
                data?.extraData?.action?.()
                break;
            case AlertAction.cancel:
                data?.extraData?.cancelAction?.()
                break;
            default:
                break;
        }
    }

    const alertFactor = useAlertConfirmHook({
        onClose: onCloseAlert
    })

    const onHandlerSubmit = (result: GenericResponse) => {
        const data = alertFactor.onGetAlertData()
        const success = result.status === ResponseCodeDB.success
        if (success) {
            consoleLog('onHandlerSubmit', data)
            data?.extraData?.action?.()
            alertFactor.onChangeDisplay(false)
        }
    }

    const onEnableAllIntegrationProvider = async () => {
        if (!hasPermissionProfile([UserProfileType.SPAU, UserProfileType.OSDA])) return null
        submitData.onChangeLoading(
            true,
            TypeLoading.find,
            true
        )
        const body: EnableIntegrationProviderRequest = {
            idExternalEnterprise,
            idProvider
        }
        const result = await ConnectionController.enableAllIntegrationProvider(body)
        consoleLog('onEnableAllIntegrationProvider', result, body)
        if (!result) return null
        if (result?.status === ResponseCodeDB.success) callback?.()
        submitData.onChangeLoading(
            false,
            TypeLoading.find,
            true
        )
        showToast({
            id: toastId,
            title: 'Enable All Api',
            subtitle: result?.message,
            resultCode: result?.status
        })
    }

    const onPressButton = () => {
        const tint = colors.warning as PaletteColors
        alertFactor.onChangeDisplay(true, {
            message: <AuthenticationFactorComponent onHandlerSubmit={onHandlerSubmit} />,
            color: tint,
            extraData: {
                colorClassName: 'warning',
                action: () => onEnableAllIntegrationProvider(),
                enableConfirm: false,
                enableCancel: false,
                enableClose: true
            }
        });
    }

    return {
        alertFactor,
        submitData,
        onPressButton
    }
}