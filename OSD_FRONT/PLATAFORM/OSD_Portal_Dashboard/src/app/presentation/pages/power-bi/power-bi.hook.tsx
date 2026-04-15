import { Report } from 'powerbi-client'
import { useContext, useEffect, useMemo, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { onCancelToken } from 'services/call-api.helper'
import { consoleLog } from 'services/console-log.helper'
import { PowerBIController } from 'services/power-bi.controller'
import { QueryContext, ReportBIData, ReportBIResponse, ResponseCodeDB, TypeLoading, UserProfileType } from 'shared-types'
import { useActivePermission } from 'ui_components/active-permission.hook'
import { useCustomTimeoutHook } from 'ui_components/custom-timeout.hook'
import { useLoadingData } from 'ui_components/loading-data.hook'
import { ReportContext } from 'ui_components/report.provider'
import { UserContext } from 'ui_components/user.provider'

export const usePowerBIHook = () => {

    const {
        state,
        pathname
    } = useLocation()

    const {
        userData
    } = useContext(UserContext)

    const {
        reportBIData,
        embedData: embedDataLoad,
        onGetReportResourcesEmbedData
    } = useContext(ReportContext)

    const {
        hasPermissionProfile
    } = useActivePermission()

    const {
        reportName
    } = { ...state }

    const data = useLoadingData<ReportBIResponse, ReportBIData>()
    const [loaded, setLoaded] = useState(false)
    const loadedRef = useRef(false)
    loadedRef.current = loaded

    const [report, setReport] = useState<Report>();
    const reportRef = useRef<Report>()
    reportRef.current = report

    useEffect(() => {
        onGetReportBiEmbedData()
        return () => {
            onCancelToken(QueryContext.getReportBiEmbedData)
        }
    }, [])

    useEffect(() => {
        onSetActivePage()
    }, [
        reportName,
        pathname,
        loadedRef?.current
    ])

    const onSetActivePage = async () => {
        if (reportRef?.current && loadedRef?.current) {
            reportRef.current.getPages()
                .then(pages => {
                    const targetPage = pages.find(page => page.displayName === reportName) ?? pages[0];
                    consoleLog('report', pages, reportName, targetPage)
                    if (targetPage) {
                        targetPage.setActive()
                            .then(() => {
                                consoleLog('setActive', `${targetPage.displayName} page is was successful active.`);
                            })
                            .catch(error => {
                                consoleLog("targetPage setActive", error);
                            });
                    } else {
                        consoleLog('targetPage', 'Page not found');
                    }
                })
                .catch(error => {
                    consoleLog('Error onSetActivePage', error);
                });

        }
    }

    const onGetReportBiEmbedData = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        if (hasPermissionProfile([UserProfileType.OSDBI, UserProfileType.OSDMK])) return null
        data.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const result = await PowerBIController.getReportBiEmbedData()
        consoleLog('onGetReportBiEmbedData', result)
        data.setData(result)
        data.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
    }

    const onChangeLoaded = () => {
        setLoaded(true)
    }

    const embedData = useMemo(() => {
        let auxData = data?.dataRef?.current?.data
        if (hasPermissionProfile([UserProfileType.OSDBI, UserProfileType.OSDMK])) {
            auxData = reportBIData
        }
        return auxData
    }, [
        userData,
        data?.dataRef?.current?.data?.reportId,
        reportBIData?.reportId
    ])

    useCustomTimeoutHook({
        callback: () => onGetReportBiEmbedData(false),
        cancelCallback: () => onCancelToken(QueryContext.getReportBiEmbedData)
    })

    const onCancelRequest = () => {
        onCancelToken([
            QueryContext.getReportBiEmbedData,
            QueryContext.getReportResourcesEmbedData
        ])
    }

    const onRetryRequest = () => {
        onGetReportBiEmbedData()
        onGetReportResourcesEmbedData()
    }

    const displayEmpty = useMemo(() => {
        let display = false
        if (
            (
                data?.dataRef?.current?.status &&
                data?.dataRef?.current?.status !== ResponseCodeDB.success
            ) ||
            (
                embedDataLoad?.dataRef?.current?.status &&
                embedDataLoad?.dataRef?.current?.status !== ResponseCodeDB.success
            )
        ) {
            display = !embedData?.reportId
        }
        return display
    }, [
        data,
        data?.dataRef?.current?.data,
        embedDataLoad?.dataRef?.current?.data,
        embedData,
        userData,
        reportBIData?.reportId
    ])

    return {
        data,
        embedData,
        embedDataLoad,
        displayEmpty,
        setReport,
        onChangeLoaded,
        onCancelRequest,
        onRetryRequest
    }
}