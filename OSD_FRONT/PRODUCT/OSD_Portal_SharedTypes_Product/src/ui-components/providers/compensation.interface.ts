import { AlertDataActions, DataTableComponentProps, ElementIteration, ToastData, UUID } from 'shared-types';

import { CompensationData, CycleData, DeductionsDetailData } from '../../library-generic';
import { CompensationDetailHeaderField, CompensationStatus } from './compensation.enum';

export interface CyclesFiltersProps {
    datatableLoading: boolean;
}

export interface CycleFormProps {
    filteredClient: UUID;
}

export interface CycleDetailsPageProps {
    alert: AlertDataActions;
    alertMaximizable: AlertDataActions;
    filteredClient: UUID;
    cycleID: UUID;
    setCycleData: (data: CycleData) => void;
    goBack: () => void;
}

export interface DeductionsDetailsProps {
    compensations: CompensationData[];
    deductions: DeductionsDetailData[];
    cycleData: CycleData;
    canEdit: boolean;
    headerID?: UUID;
    callback?: (data: any) => void;
}

export interface CompensationDetailRowProps {
    cycleData: CycleData;
    isTrueUpCycle: boolean;
    compensationData: CompensationData;
    getStatusStyle: (status: CompensationStatus) => React.CSSProperties;
    renderBodyValue: (data: CompensationData, field: string) => React.JSX.Element;
}

export interface CompensationDetailsHeadersProps extends DataTableComponentProps {
    cycleData: CycleData;
    compensationData: CompensationData;
    isTrueUpCycle: boolean;
}

export interface CompensationDetailsProps {
    cycleData: CycleData;
    compensationData: CompensationData;
    [CompensationDetailHeaderField.Id]: UUID;
}

export interface SidebarEditCompensationProps {
    alert: AlertDataActions;
    canEditDeductions: boolean;
    showToast: (toastData: ToastData) => void;
    handleEditedData: (id: string) => Promise<void>;
    openDeductionsModal: (
        deductionsData?: DeductionsDetailData[],
        headerID?: UUID,
        callback?: (data: any) => void
    ) => void;
}

export interface SidebarDownloadCompensationsProps {
    originalFields: string[];
    originalLabels: string[];
    compensationsData: CompensationData[];
    cycleData: CycleData;
    showToast: (toastData: ToastData) => void;
    renderBodyValue: (data: CompensationData, field: string) => React.JSX.Element;
}

export interface SidebarDownloadTableProps extends DataTableComponentProps {
    selectedCompensationColumns: ElementIteration[];
    selectedDetailsColumns: ElementIteration[];
    compensationsData: CompensationData[];
    cycleData: CycleData;
}
