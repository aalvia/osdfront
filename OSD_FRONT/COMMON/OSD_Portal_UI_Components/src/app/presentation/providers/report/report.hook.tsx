import { consoleLog, onCancelToken, PowerBIController, SecurityController } from 'library-generic';
import { useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import {
    ElementIteration,
    QueryContext,
    ReportClientBIData,
    ReportClientBIResponse,
    ReportResourceEmbedData,
    ReportResourceEmbedRequest,
    ReportResourceEmbedResponse,
    TypeLoading,
    UserProfileType,
} from 'shared-types';
import { useActivePermission, useLoadingData } from '../../hooks';
import { ClientContext } from '../client';
import { PortalContext } from '../portal';
import { UserContext } from '../user';

const useReportProvider = () => {
    const { hasPermissionProfile } = useActivePermission();

    const { userData } = useContext(UserContext);

    const { onFillModuleItems } = useContext(PortalContext);

    const { selectedClient } = useContext(ClientContext);

    const reportData = useLoadingData<ReportClientBIResponse, ReportClientBIData>({ dataKey: 'data' });

    const embedData = useLoadingData<ReportResourceEmbedResponse, ReportResourceEmbedData>({ dataKey: 'data' });

    const [selectedReport, setSelectedReport] = useState<ElementIteration>(null);
    const selectedReportRef = useRef<ElementIteration>(null);
    selectedReportRef.current = selectedReport;

    useEffect(() => {
        return () => {
            onCancelToken([QueryContext.getReportsByClientBI, QueryContext.getReportResourcesEmbedData]);
        };
    }, []);

    useEffect(() => {
        onGetReportsClientBI();
    }, [userData, selectedClient?.code]);

    useEffect(() => {
        onGetReportResourcesEmbedData();
    }, [selectedReportRef?.current]);

    useEffect(() => {
        onFillModuleItems(embedData?.dataRef?.current?.data?.resources);
    }, [embedData?.dataRef?.current?.data?.resources]);

    const onGetReportsClientBI = async (enableLoading = true, typeLoading: TypeLoading = TypeLoading.find) => {
        if (reportData?.dataRef?.current?.data) reportData.setData(null);
        if (selectedReportRef?.current?.code) setSelectedReport(null);
        if (embedData?.dataRef?.current?.data) embedData.setData(null);
        const access = hasPermissionProfile([UserProfileType.OSDBI, UserProfileType.OSDMK]);
        if (access && selectedClient?.code) {
            reportData.onChangeLoading(true, typeLoading, enableLoading);
            const result = await SecurityController.getReportsByClientBI({
                idExternalEnterprise: selectedClient.code,
            });
            consoleLog('onGetReportsClientBI', result, access);
            reportData.setData(result);
            reportData.onChangeLoading(false, typeLoading, enableLoading);
        }
    };

    const onGetReportResourcesEmbedData = async (enableLoading = true, typeLoading: TypeLoading = TypeLoading.find) => {
        if (!selectedReportRef?.current?.code) return null;
        const access = hasPermissionProfile([UserProfileType.OSDBI, UserProfileType.OSDMK]);
        if (access) {
            embedData.onChangeLoading(true, typeLoading, enableLoading);
            const body: ReportResourceEmbedRequest = {
                idItemReport: selectedReportRef?.current?.code,
                rls: selectedReportRef?.current?.extraData?.rls ?? null,
            };
            const result = await PowerBIController.getReportResourcesEmbedData(body);
            consoleLog('onGetReportResourcesEmbedData', result, body);
            embedData.setData(result);
            embedData.onChangeLoading(false, typeLoading, enableLoading);
        }
    };

    const onChangeSelectedReport = useCallback(
        (item: ElementIteration, rls?: string) => {
            if (
                item?.code !== selectedReportRef?.current?.code ||
                item?.extraData?.rls !== selectedReportRef?.current?.extraData?.rls
            ) {
                setSelectedReport({ ...item, extraData: { rls } });
            }
        },
        [selectedReportRef?.current]
    );

    const reportItems: ElementIteration[] = useMemo(() => {
        let items = [];
        if (reportData.existDataList()) {
            items = reportData.getDataList().map((item) => ({
                code: item.idItemReport,
                name: item.name,
                extraData: {
                    rls: item.rls,
                },
            }));
        }
        return items;
    }, [reportData?.dataRef?.current?.data]);

    const reportBIData = useMemo(() => {
        return embedData?.dataRef?.current?.data?.embedData;
    }, [embedData?.dataRef?.current?.data?.embedData]);

    return {
        reportItems,
        selectedReportRef,
        reportData,
        reportBIData,
        embedData,
        onChangeSelectedReport,
        onGetReportResourcesEmbedData,
    };
};

export default useReportProvider;
