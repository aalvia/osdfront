import {
    ElementIteration,
    ReportBIData,
    ReportClientBIData,
    ReportClientBIResponse,
    ReportResourceEmbedData,
    ReportResourceEmbedResponse,
    TypeLoading,
} from '..';
import { LoadingDataActions } from './loading-data.interface';

export interface ReportContextProps {
    reportItems: ElementIteration[];
    reportData: LoadingDataActions<ReportClientBIResponse, ReportClientBIData, Record<string, any>>;
    selectedReport: ElementIteration;
    reportBIData: ReportBIData;
    embedData: LoadingDataActions<ReportResourceEmbedResponse, ReportResourceEmbedData, Record<string, any>>;
    onChangeSelectedReport: (item: ElementIteration, rls?: string) => void;
    onGetReportResourcesEmbedData: (enableLoading?: boolean, typeLoading?: TypeLoading) => Promise<any>;
}
