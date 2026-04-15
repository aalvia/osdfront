import {
    CreateCycleRequest,
    CycleRequest,
    CyclesRequest,
    ProviderCycleControllerInterface,
    ProviderGroupsForCycleCreationRequest,
} from 'shared-types-product';

import {
    createCycle,
    deleteCycle,
    getAllCycles,
    getCycleById,
    getGroupTypeCycle,
    getProviderGroupsForCycleCreation,
    recalculateCycle,
} from '../../../application';
import { ProviderRepository } from '../../repositories';

const api = new ProviderRepository();

export class ProviderCycleController {
    static async createCycle(data: CreateCycleRequest) {
        return await createCycle(api, data);
    }

    static async deleteCycle(data: CycleRequest) {
        return await deleteCycle(api, data);
    }

    static async recalculateCycle(data: CycleRequest) {
        return await recalculateCycle(api, data);
    }

    static async getAllCycles(data: CyclesRequest) {
        return await getAllCycles(api, data);
    }

    static async getGroupTypeCycle() {
        return await getGroupTypeCycle(api);
    }

    static async getCycleById(data: CycleRequest) {
        return await getCycleById(api, data);
    }

    static async getProviderGroupsForCycleCreation(data: ProviderGroupsForCycleCreationRequest) {
        return await getProviderGroupsForCycleCreation(api, data);
    }
}

const _: ProviderCycleControllerInterface = ProviderCycleController;
