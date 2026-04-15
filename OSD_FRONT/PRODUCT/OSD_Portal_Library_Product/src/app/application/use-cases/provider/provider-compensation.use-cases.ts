import { callApi } from 'library-generic';
import { GenericResponse } from 'shared-types';
import {
    CompensationDetailsHeadersRequest,
    CompensationDetailsHeadersResponse,
    CompensationDetailsRequest,
    CompensationDetailsResponse,
    CompensationRequest,
    CompensationResponse,
    CompensationsResponse,
    CreateUpdateUserConfigRequest,
    CycleRequest,
    DeductionsDetailResponse,
    DownloadCompensationsRequest,
    DownloadCompensationsResponse,
    EstimatedDeductionDetailsRequest,
    EstimatedDeductionDetailsResponse,
    MutationContext,
    ProviderInterface,
    QueryContext,
    SaveDeductionsRequest,
    UpdateCompensationRequest,
    UploadDeductionsRequest,
    UserConfigRequest,
    UserConfigResponse,
} from 'shared-types-product';

export const getAllCompensations = async (
    inter: ProviderInterface,
    data: CycleRequest
): Promise<CompensationsResponse> => {
    return callApi<QueryContext.getAllCompensations, CompensationsResponse, CycleRequest>(
        inter,
        QueryContext.getAllCompensations,
        data
    );
};

export const getCompensationById = async (
    inter: ProviderInterface,
    data: CompensationRequest
): Promise<CompensationResponse> => {
    return callApi<QueryContext.getCompensationById, CompensationResponse, CompensationRequest>(
        inter,
        QueryContext.getCompensationById,
        data
    );
};

export const getCompensationDetailsHeaders = async (
    inter: ProviderInterface,
    data: CompensationDetailsHeadersRequest
): Promise<CompensationDetailsHeadersResponse> => {
    return callApi<
        QueryContext.getCompensationDetailsHeaders,
        CompensationDetailsHeadersResponse,
        CompensationDetailsHeadersRequest
    >(inter, QueryContext.getCompensationDetailsHeaders, data);
};

export const getCompensationDetails = async (
    inter: ProviderInterface,
    data: CompensationDetailsRequest
): Promise<CompensationDetailsResponse> => {
    return callApi<QueryContext.getCompensationDetails, CompensationDetailsResponse, CompensationDetailsRequest>(
        inter,
        QueryContext.getCompensationDetails,
        data
    );
};

export const getAllDeductions = async (
    inter: ProviderInterface,
    data: CycleRequest
): Promise<DeductionsDetailResponse> => {
    return callApi<QueryContext.getAllDeductions, DeductionsDetailResponse, CycleRequest>(
        inter,
        QueryContext.getAllDeductions,
        data
    );
};

export const getAllLocationsByClient = async (
    inter: ProviderInterface,
    data: CycleRequest
): Promise<DeductionsDetailResponse> => {
    return callApi<QueryContext.getAllLocationsByClient, GenericResponse, CycleRequest>(
        inter,
        QueryContext.getAllLocationsByClient,
        data
    );
};

export const getEstimatedDeductionDetails = async (
    inter: ProviderInterface,
    data: EstimatedDeductionDetailsRequest
): Promise<EstimatedDeductionDetailsResponse> => {
    return callApi<
        QueryContext.getEstimatedDeductionDetails,
        EstimatedDeductionDetailsResponse,
        EstimatedDeductionDetailsRequest
    >(inter, QueryContext.getEstimatedDeductionDetails, data);
};

export const uploadDeductions = async (
    inter: ProviderInterface,
    data: UploadDeductionsRequest
): Promise<DeductionsDetailResponse> => {
    return callApi<MutationContext.uploadDeductions, DeductionsDetailResponse, UploadDeductionsRequest>(
        inter,
        MutationContext.uploadDeductions,
        data
    );
};

export const saveDeductions = async (
    inter: ProviderInterface,
    data: SaveDeductionsRequest
): Promise<GenericResponse> => {
    return callApi<MutationContext.saveDeductions, GenericResponse, SaveDeductionsRequest>(
        inter,
        MutationContext.saveDeductions,
        data
    );
};

export const downloadCompensations = async (
    inter: ProviderInterface,
    data: DownloadCompensationsRequest
): Promise<DownloadCompensationsResponse> => {
    return callApi<MutationContext.downloadCompensations, DownloadCompensationsResponse, DownloadCompensationsRequest>(
        inter,
        MutationContext.downloadCompensations,
        data
    );
};

export const submitAllCompensations = async (
    inter: ProviderInterface,
    data: CycleRequest
): Promise<GenericResponse> => {
    return callApi<MutationContext.submitAllCompensations, GenericResponse, CycleRequest>(
        inter,
        MutationContext.submitAllCompensations,
        data
    );
};

export const overwriteAllCompensations = async (
    inter: ProviderInterface,
    data: CycleRequest
): Promise<GenericResponse> => {
    return callApi<MutationContext.overwriteAllCompensations, GenericResponse, CycleRequest>(
        inter,
        MutationContext.overwriteAllCompensations,
        data
    );
};

export const closeAllCompensations = async (inter: ProviderInterface, data: CycleRequest): Promise<GenericResponse> => {
    return callApi<MutationContext.closeAllCompensations, GenericResponse, CycleRequest>(
        inter,
        MutationContext.closeAllCompensations,
        data
    );
};

export const updateCompensation = async (
    inter: ProviderInterface,
    data: UpdateCompensationRequest
): Promise<GenericResponse> => {
    return callApi<MutationContext.updateCompensation, GenericResponse, UpdateCompensationRequest>(
        inter,
        MutationContext.updateCompensation,
        data
    );
};

export const resubmitCompensation = async (
    inter: ProviderInterface,
    data: CompensationRequest
): Promise<GenericResponse> => {
    return callApi<MutationContext.resubmitCompensation, GenericResponse, CompensationRequest>(
        inter,
        MutationContext.resubmitCompensation,
        data
    );
};

export const overwriteCompensation = async (
    inter: ProviderInterface,
    data: CompensationRequest
): Promise<GenericResponse> => {
    return callApi<MutationContext.overwriteCompensation, GenericResponse, CompensationRequest>(
        inter,
        MutationContext.overwriteCompensation,
        data
    );
};

export const deleteCompensation = async (
    inter: ProviderInterface,
    data: CompensationRequest
): Promise<GenericResponse> => {
    return callApi<MutationContext.deleteCompensation, GenericResponse, CompensationRequest>(
        inter,
        MutationContext.deleteCompensation,
        data
    );
};

export const recalculateCompensation = async (
    inter: ProviderInterface,
    data: CompensationRequest
): Promise<GenericResponse> => {
    return callApi<MutationContext.recalculateCompensation, GenericResponse, CompensationRequest>(
        inter,
        MutationContext.recalculateCompensation,
        data
    );
};

export const createUpdateUserConfig = async (
    inter: ProviderInterface,
    data: CreateUpdateUserConfigRequest
): Promise<GenericResponse> => {
    return callApi<MutationContext.createUpdateUserConfig, GenericResponse, CreateUpdateUserConfigRequest>(
        inter,
        MutationContext.createUpdateUserConfig,
        data
    );
};

export const getUserConfigByType = async (
    inter: ProviderInterface,
    data: UserConfigRequest
): Promise<UserConfigResponse> => {
    return callApi<QueryContext.getUserConfigByType, UserConfigResponse, UserConfigRequest>(
        inter,
        QueryContext.getUserConfigByType,
        data
    );
};
