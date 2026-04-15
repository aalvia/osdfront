import React from 'react'
import { useLocation } from "react-router-dom";
import {
    IntegrationConnectionManagementPage,
    IntegrationManagementPage
} from '..';

export const IntegrationConnectionPage = () => {

    const {
        state = {}
    } = useLocation()

    const {
        embedded = false
    } = state

    if (embedded) return <IntegrationManagementPage/>
    return <IntegrationConnectionManagementPage/>
}