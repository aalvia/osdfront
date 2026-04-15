import { DateField, FileDocument, GenericResponse, PaginationRequest, UUID } from 'shared-types';

import { CycleRequest } from '../';
import { ContractField, ContractRuleField, ManagementField } from '../../ui-components';
import {
    CompensationDetailField,
    CompensationDetailHeaderField,
    CompensationField,
    CompensationsDownloadField,
    CompensationStatus,
    CycleField,
    DeductionField,
    UserConfigDetail,
    UserConfigType,
} from '../../ui-components/providers/compensation.enum';

export interface ProviderCompensationControllerInterface {
    getAllCompensations(data: CycleRequest): Promise<CompensationsResponse>;
    getCompensationById(data: CompensationRequest): Promise<CompensationResponse>;
    getCompensationDetailsHeaders(data: CompensationDetailsHeadersRequest): Promise<CompensationDetailsHeadersResponse>;
    getCompensationDetails(data: CompensationDetailsRequest): Promise<CompensationDetailsResponse>;
    getAllDeductions(data: CycleRequest): Promise<DeductionsDetailResponse>;
    getEstimatedDeductionDetails(data: EstimatedDeductionDetailsRequest): Promise<EstimatedDeductionDetailsResponse>;
    uploadDeductions(data: UploadDeductionsRequest): Promise<DeductionsDetailResponse>;
    saveDeductions(data: SaveDeductionsRequest): Promise<GenericResponse>;
    downloadCompensations(data: DownloadCompensationsRequest): Promise<DownloadCompensationsResponse>;
    submitAllCompensations(data: CycleRequest): Promise<GenericResponse>;
    overwriteAllCompensations(data: CycleRequest): Promise<GenericResponse>;
    closeAllCompensations(data: CycleRequest): Promise<GenericResponse>;
    updateCompensation(data: UpdateCompensationRequest): Promise<GenericResponse>;
    resubmitCompensation(data: CompensationRequest): Promise<GenericResponse>;
    overwriteCompensation(data: CompensationRequest): Promise<GenericResponse>;
    deleteCompensation(data: CompensationRequest): Promise<GenericResponse>;
    recalculateCompensation(data: CompensationRequest): Promise<GenericResponse>;
    createUpdateUserConfig(data: CreateUpdateUserConfigRequest): Promise<GenericResponse>;
    getUserConfigByType(data: UserConfigRequest): Promise<UserConfigResponse>;
    getAllLocationsByClient(data: LocationRequest): Promise<GenericResponse>;
}

export interface ProviderCompensationInterface {
    getAllCompensations(data: CycleRequest, signal?: AbortSignal): Promise<CompensationsResponse>;
    getCompensationById(data: CompensationRequest, signal?: AbortSignal): Promise<CompensationResponse>;
    getCompensationDetailsHeaders(
        data: CompensationDetailsHeadersRequest,
        signal?: AbortSignal
    ): Promise<CompensationDetailsHeadersResponse>;
    getCompensationDetails(
        data: CompensationDetailsRequest,
        signal?: AbortSignal
    ): Promise<CompensationDetailsResponse>;
    getAllDeductions(data: CycleRequest, signal?: AbortSignal): Promise<DeductionsDetailResponse>;
    getAllLocationsByClient(data: LocationRequest, signal?: AbortSignal): Promise<GenericResponse>;
    getEstimatedDeductionDetails(
        data: EstimatedDeductionDetailsRequest,
        signal?: AbortSignal
    ): Promise<EstimatedDeductionDetailsResponse>;
    uploadDeductions(data: UploadDeductionsRequest, signal?: AbortSignal): Promise<DeductionsDetailResponse>;
    saveDeductions(data: SaveDeductionsRequest, signal?: AbortSignal): Promise<GenericResponse>;
    downloadCompensations(
        data: DownloadCompensationsRequest,
        signal?: AbortSignal
    ): Promise<DownloadCompensationsResponse>;
    submitAllCompensations(data: CycleRequest, signal?: AbortSignal): Promise<GenericResponse>;
    overwriteAllCompensations(data: CycleRequest, signal?: AbortSignal): Promise<GenericResponse>;
    closeAllCompensations(data: CycleRequest, signal?: AbortSignal): Promise<GenericResponse>;
    updateCompensation(data: UpdateCompensationRequest, signal?: AbortSignal): Promise<GenericResponse>;
    resubmitCompensation(data: CompensationRequest, signal?: AbortSignal): Promise<GenericResponse>;
    overwriteCompensation(data: CompensationRequest, signal?: AbortSignal): Promise<GenericResponse>;
    deleteCompensation(data: CompensationRequest, signal?: AbortSignal): Promise<GenericResponse>;
    recalculateCompensation(data: CompensationRequest, signal?: AbortSignal): Promise<GenericResponse>;
    createUpdateUserConfig(data: CreateUpdateUserConfigRequest, signal?: AbortSignal): Promise<GenericResponse>;
    getUserConfigByType(data: UserConfigRequest, signal?: AbortSignal): Promise<UserConfigResponse>;
}

export interface CompensationRequest {
    [CompensationField.Id]: UUID;
}

export interface CompensationDetailsHeadersRequest extends CompensationRequest {
    [CycleField.PayrollType]: UUID;
    [ManagementField.IdGroup]: UUID;
}

export interface CompensationDetailsRequest extends CompensationRequest, PaginationRequest {
    [CompensationDetailHeaderField.Id]: UUID;
    [CycleField.PayrollType]: UUID;
    [ManagementField.IdGroup]: UUID;
}

export interface CompensationsResponse extends GenericResponse {
    data?: CompensationData[];
}

export interface CompensationDetailsHeadersResponse extends GenericResponse {
    data?: CompensationDetailHeaderData[];
}

export interface CompensationDetailsResponse extends GenericResponse {
    data?: CompensationDetailData[];
}

export interface CompensationData extends CompensationRequest, CycleRequest {
    [ManagementField.IdGroup]?: UUID;
    [ContractField.Id]?: UUID;
    [CompensationField.Amount]: number;
    [ContractRuleField.Amount]?: number;
    [CompensationField.Guarantee]?: number;
    [CompensationField.Deductions]?: number;
    [CompensationField.Calculated]?: number;
    [CompensationField.Total]?: number;
    [CompensationField.Contract]?: number;
    [CompensationField.AdminNotes]?: string;
    [CompensationField.SubmittedAt]?: string;
    [CompensationField.SubmittedBy]?: string;
    [CompensationField.ApprovedAt]?: string;
    [CompensationField.ApprovedBy]?: string;
    [CompensationField.DeclinedAt]?: string;
    [CompensationField.DeclinedBy]?: string;
    [CompensationField.ClosedAt]?: string;
    [CompensationField.ClosedBy]?: string;
    [CompensationField.OverwrittenAt]?: string;
    [CompensationField.OverwrittenBy]?: string;
    [CompensationField.ResubmittedAt]?: string;
    [CompensationField.ResubmittedBy]?: string;
    [CompensationField.Status]?: CompensationStatus;
    [CompensationField.IsOverwritten]: boolean;
    [CompensationField.IsResubmitted]: boolean;
    [CompensationField.NeedAttention]?: boolean;
    [CompensationField.WorkedDays]?: number;
    [CompensationField.IsTrueDown]?: boolean;
}

export interface CompensationDetailHeaderData {
    [CompensationDetailHeaderField.Id]: UUID;
    [CompensationDetailHeaderField.PracticeName]: string;
    [CompensationField.Amount]: number;
    [CompensationField.Contract]?: number;
    [CompensationField.Calculated]?: number;
    [CompensationField.Deductions]?: number;
    [CompensationField.Total]: number;
}

export interface CompensationDetailData {
    [CompensationDetailField.Id]: UUID;
    [CompensationDetailField.Date]: Date;
    [CompensationDetailField.Amount]: number;
}

export interface CompensationResponse extends GenericResponse {
    data?: CompensationData;
}

export interface UpdateCompensationRequest extends CompensationRequest {
    [CompensationField.AdminNotes]: string;
}

export interface DeductionsDetailData {
    [DeductionField.Id]: UUID;
    [CompensationField.Id]?: UUID;
    [ContractRuleField.Id]?: UUID;
    [DeductionField.CalculationRuleType]?: UUID;
    [DateField.Date]: string;
    [DeductionField.Amount]: number;
    [DeductionField.File]?: string;
    [DeductionField.Description]: string;
    [DeductionField.TotalAmount]: number;
    [DeductionField.OriginalName]?: string;
    [DeductionField.OriginalRuleType]?: string;
    [DeductionField.RuleAmount]?: number;
    [DeductionField.RulePerc]?: number;
    [DeductionField.IdLocation]?: UUID;
    [DeductionField.OriginalLocation]?: string;
    [DeductionField.Vendor]?: string;
}

export interface UserConfig {
    configKey: UserConfigDetail;
    configValue: string;
}

export interface UserConfigRequest {
    configurationTypeName: UserConfigType;
}

export interface UserConfigResponse extends GenericResponse {
    data?: UserConfig[];
}

export interface CreateUpdateUserConfigRequest extends UserConfigRequest, UserConfig {}

export interface DownloadCompensationsRequest extends CycleRequest {
    [CompensationsDownloadField.CompensationColumns]: string[];
    [CompensationsDownloadField.DetailsColumns]: string[];
}

export interface DownloadCompensationsResponse extends GenericResponse {
    [CompensationsDownloadField.File]: FileDocument;
}

export interface UploadDeductionsRequest extends CycleRequest {
    [CycleField.DeductionsFile]: FileDocument;
    [CycleField.PayrollType]: UUID;
    overwrite?: boolean;
}

export interface SaveDeductionsRequest {
    [CycleField.Id]: UUID;
    [CompensationField.Id]?: UUID;
    [CycleField.PayrollType]: UUID;
    [CycleField.DeductionsTable]: DeductionsTablePayload[];
}

export interface LocationRequest {
    [CycleField.Id]: UUID;
}

export interface DeductionsTablePayload extends Partial<DeductionsDetailData> {
    [ManagementField.IdGroup]?: UUID;
    isRemoved?: boolean;
}

export interface DeductionsDetailResponse extends GenericResponse {
    data?: DeductionsDetailData[];
}

export interface EstimatedDeductionDetailsRequest {
    [CompensationField.Id]: UUID;
    [DeductionField.Amount]: number;
    [DeductionField.CalculationRuleType]: UUID;
}

export interface EstimatedDeductionDetailsResponse extends GenericResponse {
    data: {
        [DeductionField.RuleAmount]?: number;
        [DeductionField.RulePerc]?: number;
        [DeductionField.TotalAmount]: number;
    };
}
