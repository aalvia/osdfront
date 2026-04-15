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
    LocationRequest,
    MutationContext,
    ProviderCompensationInterface,
    QueryContext,
    SaveDeductionsRequest,
    UpdateCompensationRequest,
    UploadDeductionsRequest,
    UserConfigRequest,
    UserConfigResponse,
} from 'shared-types-product';

import { environment } from '../../../../environments/environment';
import {
    CLOSE_ALL_COMPENSATIONS_MUTATION,
    CREATE_UPDATE_USER_CONFIG_MUTATION,
    DELETE_COMPENSATION_MUTATION,
    DOWNLOAD_COMPENSATIONS_MUTATION,
    GET_ALL_COMPENSATIONS_QUERY,
    GET_ALL_DEDUCTIONS_QUERY,
    GET_COMPENSATION_BY_ID_QUERY,
    GET_COMPENSATION_DETAILS_HEADERS_QUERY,
    GET_COMPENSATION_DETAILS_QUERY,
    GET_ESTIMATED_DEDUCTION_TOTAL_QUERY,
    GET_USER_CONFIG_BY_TYPE_QUERY,
    GraphQLClientProduct as GraphQLClient,
    OVERWRITE_ALL_COMPENSATIONS_MUTATION,
    OVERWRITE_COMPENSATION_MUTATION,
    RECALCULATE_COMPENSATION_MUTATION,
    RESUBMIT_COMPENSATION_MUTATION,
    SAVE_DEDUCTIONS_MUTATION,
    SUBMIT_ALL_COMPENSATIONS_MUTATION,
    UPDATE_COMPENSATION_MUTATION,
    UPLOAD_DEDUCTIONS_MUTATION,
    GET_LOCATIONS_BY_CLIENT_QUERY,
} from '../../adapters';

const { PROVIDER_API } = environment;
const { PROTOCOL, IP_DOMAIN, PORT, BASE_PATH } = PROVIDER_API;
const uri = `${PROTOCOL}://${IP_DOMAIN}${PORT}${BASE_PATH}`;

export class ProviderCompensationRepository implements ProviderCompensationInterface {
    async getAllCompensations(params: CycleRequest, signal?: AbortSignal) {
        const client = await GraphQLClient.createInstance(uri);
        const response = await client.query<CompensationsResponse>(
            GET_ALL_COMPENSATIONS_QUERY,
            params,
            QueryContext.getAllCompensations,
            signal
        );
        return response;
    }

    async getCompensationById(params: CompensationRequest, signal?: AbortSignal) {
        const client = await GraphQLClient.createInstance(uri);
        const response = await client.query<CompensationResponse>(
            GET_COMPENSATION_BY_ID_QUERY,
            params,
            QueryContext.getCompensationById,
            signal
        );
        return response;
    }

    async getCompensationDetailsHeaders(params: CompensationDetailsHeadersRequest, signal?: AbortSignal) {
        const client = await GraphQLClient.createInstance(uri);
        const response = await client.query<CompensationDetailsHeadersResponse>(
            GET_COMPENSATION_DETAILS_HEADERS_QUERY,
            params,
            QueryContext.getCompensationDetailsHeaders,
            signal
        );
        return response;
    }

    async getCompensationDetails(params: CompensationDetailsRequest, signal?: AbortSignal) {
        const client = await GraphQLClient.createInstance(uri);
        const response = await client.query<CompensationDetailsResponse>(
            GET_COMPENSATION_DETAILS_QUERY,
            params,
            QueryContext.getCompensationDetails,
            signal
        );
        return response;
    }

    async getAllDeductions(params: CycleRequest, signal?: AbortSignal) {
        const client = await GraphQLClient.createInstance(uri);
        const response = await client.query<DeductionsDetailResponse>(
            GET_ALL_DEDUCTIONS_QUERY,
            params,
            QueryContext.getAllDeductions,
            signal
        );
        return response;
    }

    async getAllLocationsByClient(params: LocationRequest, signal?: AbortSignal) {
        const client = await GraphQLClient.createInstance(uri);
        const response = await client.query<GenericResponse>(
            GET_LOCATIONS_BY_CLIENT_QUERY,
            params,
            QueryContext.getAllLocationsByClient,
            signal
        );
        return response;
    }

    async getEstimatedDeductionDetails(params: EstimatedDeductionDetailsRequest, signal?: AbortSignal) {
        const client = await GraphQLClient.createInstance(uri);
        const response = await client.query<EstimatedDeductionDetailsResponse>(
            GET_ESTIMATED_DEDUCTION_TOTAL_QUERY,
            params,
            QueryContext.getEstimatedDeductionDetails,
            signal
        );
        return response;
    }

    async uploadDeductions(params: UploadDeductionsRequest, signal?: AbortSignal) {
        const client = await GraphQLClient.createInstance(uri);
        const response = await client.mutate<DeductionsDetailResponse>(
            UPLOAD_DEDUCTIONS_MUTATION,
            params,
            MutationContext.uploadDeductions,
            signal
        );
        return response;
    }

    async saveDeductions(params: SaveDeductionsRequest, signal?: AbortSignal) {
        const client = await GraphQLClient.createInstance(uri);
        const response = await client.mutate<GenericResponse>(
            SAVE_DEDUCTIONS_MUTATION,
            params,
            MutationContext.saveDeductions,
            signal
        );
        return response;
    }

    async downloadCompensations(params: DownloadCompensationsRequest, signal?: AbortSignal) {
        const client = await GraphQLClient.createInstance(uri);
        const response = await client.mutate<DownloadCompensationsResponse>(
            DOWNLOAD_COMPENSATIONS_MUTATION,
            params,
            MutationContext.downloadCompensations,
            signal
        );
        return response;
    }

    async submitAllCompensations(params: CycleRequest, signal?: AbortSignal) {
        const client = await GraphQLClient.createInstance(uri);
        const response = await client.mutate<GenericResponse>(
            SUBMIT_ALL_COMPENSATIONS_MUTATION,
            params,
            MutationContext.submitAllCompensations,
            signal
        );
        return response;
    }

    async overwriteAllCompensations(params: CycleRequest, signal?: AbortSignal) {
        const client = await GraphQLClient.createInstance(uri);
        const response = await client.mutate<GenericResponse>(
            OVERWRITE_ALL_COMPENSATIONS_MUTATION,
            params,
            MutationContext.overwriteAllCompensations,
            signal
        );
        return response;
    }

    async closeAllCompensations(params: CycleRequest, signal?: AbortSignal) {
        const client = await GraphQLClient.createInstance(uri);
        const response = await client.mutate<GenericResponse>(
            CLOSE_ALL_COMPENSATIONS_MUTATION,
            params,
            MutationContext.closeAllCompensations,
            signal
        );
        return response;
    }

    async updateCompensation(params: UpdateCompensationRequest, signal?: AbortSignal) {
        const client = await GraphQLClient.createInstance(uri);
        const response = await client.mutate<GenericResponse>(
            UPDATE_COMPENSATION_MUTATION,
            params,
            MutationContext.updateCompensation,
            signal
        );
        return response;
    }

    async resubmitCompensation(params: CompensationRequest, signal?: AbortSignal) {
        const client = await GraphQLClient.createInstance(uri);
        const response = await client.mutate<GenericResponse>(
            RESUBMIT_COMPENSATION_MUTATION,
            params,
            MutationContext.resubmitCompensation,
            signal
        );
        return response;
    }

    async overwriteCompensation(params: CompensationRequest, signal?: AbortSignal) {
        const client = await GraphQLClient.createInstance(uri);
        const response = await client.mutate<GenericResponse>(
            OVERWRITE_COMPENSATION_MUTATION,
            params,
            MutationContext.overwriteCompensation,
            signal
        );
        return response;
    }

    async deleteCompensation(params: CompensationRequest, signal?: AbortSignal) {
        const client = await GraphQLClient.createInstance(uri);
        const response = await client.mutate<GenericResponse>(
            DELETE_COMPENSATION_MUTATION,
            params,
            MutationContext.deleteCompensation,
            signal
        );
        return response;
    }

    async recalculateCompensation(params: CompensationRequest, signal?: AbortSignal) {
        const client = await GraphQLClient.createInstance(uri);
        const response = await client.mutate<GenericResponse>(
            RECALCULATE_COMPENSATION_MUTATION,
            params,
            MutationContext.recalculateCompensation,
            signal
        );
        return response;
    }

    async createUpdateUserConfig(params: CreateUpdateUserConfigRequest, signal?: AbortSignal) {
        const client = await GraphQLClient.createInstance(uri);
        const response = await client.mutate<GenericResponse>(
            CREATE_UPDATE_USER_CONFIG_MUTATION,
            params,
            MutationContext.createUpdateUserConfig,
            signal
        );
        return response;
    }

    async getUserConfigByType(params: UserConfigRequest, signal?: AbortSignal) {
        const client = await GraphQLClient.createInstance(uri);
        const response = await client.query<UserConfigResponse>(
            GET_USER_CONFIG_BY_TYPE_QUERY,
            params,
            QueryContext.getUserConfigByType,
            signal
        );
        return response;
    }
}
