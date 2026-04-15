import {
    CompensationDetailsHeadersRequest,
    CompensationDetailsRequest,
    CompensationRequest,
    CreateUpdateUserConfigRequest,
    CycleRequest,
    DownloadCompensationsRequest,
    EstimatedDeductionDetailsRequest,
    ProviderCompensationControllerInterface,
    SaveDeductionsRequest,
    UpdateCompensationRequest,
    UploadDeductionsRequest,
    UserConfigRequest,
} from 'shared-types-product';

import {
    closeAllCompensations,
    createUpdateUserConfig,
    deleteCompensation,
    downloadCompensations,
    getAllCompensations,
    getAllDeductions,
    getCompensationById,
    getCompensationDetails,
    getCompensationDetailsHeaders,
    getEstimatedDeductionDetails,
    getUserConfigByType,
    overwriteAllCompensations,
    overwriteCompensation,
    recalculateCompensation,
    resubmitCompensation,
    saveDeductions,
    submitAllCompensations,
    updateCompensation,
    uploadDeductions,
} from '../../../application';
import { ProviderRepository } from '../../repositories';

const api = new ProviderRepository();

export class ProviderCompensationController {
    static async getAllCompensations(data: CycleRequest) {
        return await getAllCompensations(api, data);
    }

    static async getCompensationById(data: CompensationRequest) {
        return await getCompensationById(api, data);
    }

    static async getCompensationDetailsHeaders(data: CompensationDetailsHeadersRequest) {
        return await getCompensationDetailsHeaders(api, data);
    }

    static async getCompensationDetails(data: CompensationDetailsRequest) {
        return await getCompensationDetails(api, data);
    }

    static async getAllDeductions(data: CycleRequest) {
        return await getAllDeductions(api, data);
    }

    static async getEstimatedDeductionDetails(data: EstimatedDeductionDetailsRequest) {
        return await getEstimatedDeductionDetails(api, data);
    }

    static async uploadDeductions(data: UploadDeductionsRequest) {
        return await uploadDeductions(api, data);
    }

    static async saveDeductions(data: SaveDeductionsRequest) {
        return await saveDeductions(api, data);
    }

    static async downloadCompensations(data: DownloadCompensationsRequest) {
        return await downloadCompensations(api, data);
    }

    static async submitAllCompensations(data: CycleRequest) {
        return await submitAllCompensations(api, data);
    }

    static async overwriteAllCompensations(data: CycleRequest) {
        return await overwriteAllCompensations(api, data);
    }

    static async closeAllCompensations(data: CycleRequest) {
        return await closeAllCompensations(api, data);
    }

    static async updateCompensation(data: UpdateCompensationRequest) {
        return await updateCompensation(api, data);
    }

    static async resubmitCompensation(data: CompensationRequest) {
        return await resubmitCompensation(api, data);
    }

    static async overwriteCompensation(data: CompensationRequest) {
        return await overwriteCompensation(api, data);
    }

    static async deleteCompensation(data: CompensationRequest) {
        return await deleteCompensation(api, data);
    }

    static async recalculateCompensation(data: CompensationRequest) {
        return await recalculateCompensation(api, data);
    }

    static async createUpdateUserConfig(data: CreateUpdateUserConfigRequest) {
        return await createUpdateUserConfig(api, data);
    }

    static async getUserConfigByType(data: UserConfigRequest) {
        return await getUserConfigByType(api, data);
    }
}

const _: ProviderCompensationControllerInterface = ProviderCompensationController;
