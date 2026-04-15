import {
    ContractDetailRequest,
    ContractRequest,
    CreateUpdateContractRequest,
    DeleteContractRequest,
    ProviderContractControllerInterface,
    UpdateContractStatusRequest,
} from 'shared-types-product';

import {
    createContract,
    deleteContract,
    getAllContracts,
    getContractById,
    updateContract,
    updateContractStatus,
} from '../../../application';
import { ProviderRepository } from '../../repositories';

const api = new ProviderRepository();

export class ProviderContractController {
    static async createContract(data: CreateUpdateContractRequest) {
        return await createContract(api, data);
    }

    static async getAllContracts(data: ContractRequest) {
        return await getAllContracts(api, data);
    }

    static async getContractById(data: ContractDetailRequest) {
        return await getContractById(api, data);
    }

    static async updateContract(data: CreateUpdateContractRequest) {
        return await updateContract(api, data);
    }

    static async deleteContract(data: DeleteContractRequest) {
        return await deleteContract(api, data);
    }

    static async updateContractStatus(data: UpdateContractStatusRequest) {
        return await updateContractStatus(api, data);
    }
}

const _: ProviderContractControllerInterface = ProviderContractController;
