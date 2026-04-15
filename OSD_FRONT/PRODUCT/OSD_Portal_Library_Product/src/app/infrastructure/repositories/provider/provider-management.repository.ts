import { GenericResponse } from 'shared-types';
import {
    ChangeStatusManagementRequest,
    CreateUpdateManagementRequest,
    GroupsClientManagementRequest,
    GroupsClientManagementResponse,
    ManagementDetailRequest,
    ManagementDetailResponse,
    ManagementRequest,
    ManagementResponse,
    MutationContext,
    ProviderManagementInterface,
    QueryContext,
    SaveManagementRequest,
    TypesClientRequest,
    TypesClientResponse,
    UsersByGroupRequest,
    UsersByGroupResponse,
} from 'shared-types-product';

import { environment } from '../../../../environments/environment';
import {
    CHANGE_STATUS_MANAGEMENT_MUTATION,
    GET_ALL_MANAGEMENTS_QUERY,
    GET_GROUPS_BY_CLIENT_QUERY,
    GET_MANAGEMENT_BY_ID_QUERY,
    GET_TYPES_FOR_CLIENT_QUERY,
    GET_USERS_BY_GROUP_QUERY,
    GraphQLClientProduct as GraphQLClient,
    SAVE_MANAGEMENT_BY_GROUP_MUTATION,
    UPDATE_MANAGEMENT_MUTATION,
} from '../../adapters';

const { PROVIDER_API } = environment;

const { PROTOCOL, IP_DOMAIN, PORT, BASE_PATH } = PROVIDER_API;

export class ProviderManagementRepository implements ProviderManagementInterface {
    async getAllManagements(params: ManagementRequest, signal?: AbortSignal) {
        const uri = `${PROTOCOL}://${IP_DOMAIN}${PORT}${BASE_PATH}`;
        const client = await GraphQLClient.createInstance(uri);
        const response = await client.query<ManagementResponse>(
            GET_ALL_MANAGEMENTS_QUERY,
            params,
            QueryContext.getAllManagements,
            signal
        );
        return response;
    }

    async getManagementById(params: ManagementDetailRequest, signal?: AbortSignal) {
        const uri = `${PROTOCOL}://${IP_DOMAIN}${PORT}${BASE_PATH}`;
        const client = await GraphQLClient.createInstance(uri);
        const response = await client.query<ManagementDetailResponse>(
            GET_MANAGEMENT_BY_ID_QUERY,
            params,
            QueryContext.getManagementById,
            signal
        );
        return response;
    }

    async updateManagement(params: CreateUpdateManagementRequest, signal?: AbortSignal) {
        const uri = `${PROTOCOL}://${IP_DOMAIN}${PORT}${BASE_PATH}`;
        const client = await GraphQLClient.createInstance(uri);
        const response = await client.mutate<GenericResponse>(
            UPDATE_MANAGEMENT_MUTATION,
            params,
            MutationContext.updateManagement,
            signal
        );
        return response;
    }

    async changeStatusManagement(params: ChangeStatusManagementRequest, signal?: AbortSignal) {
        const uri = `${PROTOCOL}://${IP_DOMAIN}${PORT}${BASE_PATH}`;
        const client = await GraphQLClient.createInstance(uri);
        const response = await client.mutate<GenericResponse>(
            CHANGE_STATUS_MANAGEMENT_MUTATION,
            params,
            MutationContext.changeStatusManagement,
            signal
        );
        return response;
    }

    async saveManagementsByGroup(params: SaveManagementRequest, signal?: AbortSignal) {
        const uri = `${PROTOCOL}://${IP_DOMAIN}${PORT}${BASE_PATH}`;
        const client = await GraphQLClient.createInstance(uri);
        const response = await client.mutate<GenericResponse>(
            SAVE_MANAGEMENT_BY_GROUP_MUTATION,
            params,
            MutationContext.saveManagementsByGroup,
            signal
        );
        return response;
    }

    async getTypesForClient(params: TypesClientRequest, signal?: AbortSignal) {
        const uri = `${PROTOCOL}://${IP_DOMAIN}${PORT}${BASE_PATH}`;
        const client = await GraphQLClient.createInstance(uri);
        const response = await client.query<TypesClientResponse>(
            GET_TYPES_FOR_CLIENT_QUERY,
            params,
            QueryContext.getTypesForClient,
            signal
        );
        return response;
    }

    async getGroupsByClient(params: GroupsClientManagementRequest, signal?: AbortSignal) {
        const uri = `${PROTOCOL}://${IP_DOMAIN}${PORT}${BASE_PATH}`;
        const client = await GraphQLClient.createInstance(uri);
        const response = await client.query<GroupsClientManagementResponse>(
            GET_GROUPS_BY_CLIENT_QUERY,
            params,
            QueryContext.getGroupsByClient,
            signal
        );
        return response;
    }

    async getUsersByGroup(params: UsersByGroupRequest, signal?: AbortSignal) {
        const uri = `${PROTOCOL}://${IP_DOMAIN}${PORT}${BASE_PATH}`;
        const client = await GraphQLClient.createInstance(uri);
        const response = await client.query<UsersByGroupResponse>(
            GET_USERS_BY_GROUP_QUERY,
            params,
            QueryContext.getUsersByGroup,
            signal
        );
        return response;
    }
}
