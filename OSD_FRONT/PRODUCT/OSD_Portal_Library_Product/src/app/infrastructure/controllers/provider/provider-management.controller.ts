import {
    ChangeStatusManagementRequest,
    CreateUpdateManagementRequest,
    GroupsClientManagementRequest,
    GroupsClientManagementResponse,
    ManagementDetailRequest,
    ManagementRequest,
    ProviderManagementControllerInterface,
    SaveManagementRequest,
    TypesClientRequest,
    UsersByGroupRequest,
    UsersByGroupResponse,
} from 'shared-types-product';

import {
    changeStatusManagement,
    getAllManagements,
    getGroupsByClient,
    getGroupsByClientSecondary,
    getManagementById,
    getTypesForClient,
    getUsersByGroup,
    saveManagementsByGroup,
    updateManagement,
} from '../../../application';
import { ProviderRepository } from '../../repositories';

const api = new ProviderRepository();

export class ProviderManagementController {
    static async getAllManagements(data: ManagementRequest) {
        return await getAllManagements(api, data);
    }

    static async getManagementById(data: ManagementDetailRequest) {
        return await getManagementById(api, data);
    }

    static async updateManagement(data: CreateUpdateManagementRequest) {
        return await updateManagement(api, data);
    }

    static async changeStatusManagement(data: ChangeStatusManagementRequest) {
        return await changeStatusManagement(api, data);
    }

    static async saveManagementsByGroup(data: SaveManagementRequest) {
        return await saveManagementsByGroup(api, data);
    }

    static async getTypesForClient(data: TypesClientRequest) {
        return await getTypesForClient(api, data);
    }

    static async getGroupsByClient(data: GroupsClientManagementRequest): Promise<GroupsClientManagementResponse> {
        return await getGroupsByClient(api, data);
    }

    static async getUsersByGroup(data: UsersByGroupRequest): Promise<UsersByGroupResponse> {
        return await getUsersByGroup(api, data);
    }

    static async getGroupsByClientSecondary(
        data: GroupsClientManagementRequest
    ): Promise<GroupsClientManagementResponse> {
        return await getGroupsByClientSecondary(api, data);
    }
}

const _: ProviderManagementControllerInterface = ProviderManagementController;
