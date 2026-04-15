import React, { useEffect, useMemo, useRef, useState } from "react"
import { useLocation } from "react-router-dom"
import { consoleLog } from "services/console-log.helper"
import { useNavigation } from "services/navigation.helper"
import {
    ElementIteration,
    NavigationPage,
    PermissionType,
    UserProfileType
} from "shared-types"
import { useActivePermission } from "ui_components/active-permission.hook"
import { EndpointsPage, ParametersPage, ResourcesBIPage, ResourcesProfilePage, SettingsPage } from "."

export const useSystemSetupHook = () => {

    const {
        pathname
    } = useLocation()

    const {
        navigateTo
    } = useNavigation()

    const {
        hasAccessPermission,
        hasPermissionProfile
    } = useActivePermission()

    const [currentIndex, setCurrentIndex] = useState(0)
    const currentIndexRef = useRef(0)
    currentIndexRef.current = currentIndex

    useEffect(() => {
        onUpdateCurrentIndex()
    }, [
        pathname
    ])

    const sectionItems: ElementIteration[] = useMemo(() => [
        {
            code: NavigationPage.adminSystemSetupSettings,
            name: 'Settings',
            extraData: {
                component: <SettingsPage />
            },
            active: hasAccessPermission(PermissionType.resource, NavigationPage.adminSystemSetupSettings)
        },
        {
            code: NavigationPage.adminSystemSetupEndpoints,
            name: 'Base Endpoints',
            extraData: {
                component: <EndpointsPage />
            },
            active: (hasAccessPermission(PermissionType.resource, NavigationPage.adminSystemSetupEndpoints) && (hasPermissionProfile(UserProfileType.SPAU) || hasPermissionProfile(UserProfileType.OSDMK) || hasPermissionProfile(UserProfileType.OSDA) ))
        },
        {
            code: NavigationPage.adminSystemSetupParameters,
            name: 'Parameters',
            extraData: {
                component: <ParametersPage />
            },
            active: hasAccessPermission(PermissionType.resource, NavigationPage.adminSystemSetupParameters)
        },
        {
            code: NavigationPage.adminSystemSetupResourcesBI,
            name: 'Resources BI',
            extraData: {
                component: <ResourcesBIPage />
            },
            active: hasAccessPermission(PermissionType.resource, NavigationPage.adminSystemSetupResourcesBI) && hasPermissionProfile([UserProfileType.SPAU, UserProfileType.OSDA, UserProfileType.OSDMK])
        },
        {
            code: NavigationPage.adminSystemSetupResourcesProfile,
            name: 'Resources Profile',
            extraData: {
                component: <ResourcesProfilePage />
            },
            active: hasAccessPermission(PermissionType.resource, NavigationPage.adminSystemSetupResourcesProfile) && hasPermissionProfile([UserProfileType.SPAU, UserProfileType.OSDA, UserProfileType.OSDMK])
        },        
    ].filter(item => item?.active), [])

    const onUpdateCurrentIndex = () => {
        const index = sectionItems.findIndex(item => item.code === pathname)
        setCurrentIndex(index >= 0 ? index : 0)
    }

    const onChangeTab = (tab: ElementIteration) => {
        consoleLog('onChangeTab', tab)
        navigateTo(tab.code)
    }

    return {
        sectionItems,
        currentIndexRef,
        onChangeTab
    }
}