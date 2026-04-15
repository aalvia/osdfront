import { GenericResponse } from 'shared-types';
import {
    CreateCycleRequest,
    CycleRequest,
    CycleResponse,
    CyclesRequest,
    CyclesResponse,
    MutationContext,
    ProviderCycleInterface,
    ProviderGroupsForCycleCreationRequest,
    ProviderGroupsForCycleCreationResponse,
    QueryContext,
} from 'shared-types-product';

import { environment } from '../../../../environments/environment';
import {
    CREATE_CYCLE_MUTATION,
    DELETE_CYCLE_MUTATION,
    GET_ALL_CYCLES_QUERY,
    GET_CYCLE_BY_ID_QUERY,
    GET_GROUP_TYPE_CYCLE_QUERY,
    GET_PROVIDER_GROUPS_FOR_CYCLE_CREATION_QUERY,
    GraphQLClientProduct as GraphQLClient,
    RECALCULATE_CYCLE_MUTATION,
} from '../../adapters';

const { PROVIDER_API } = environment;
const { PROTOCOL, IP_DOMAIN, PORT, BASE_PATH } = PROVIDER_API;
const uri = `${PROTOCOL}://${IP_DOMAIN}${PORT}${BASE_PATH}`;

export class ProviderCycleRepository implements ProviderCycleInterface {
    async createCycle(params: CreateCycleRequest, signal?: AbortSignal) {
        const client = await GraphQLClient.createInstance(uri);
        const response = await client.mutate<GenericResponse>(
            CREATE_CYCLE_MUTATION,
            params,
            MutationContext.createCycle,
            signal
        );
        return response;
    }

    async deleteCycle(params: CycleRequest, signal?: AbortSignal) {
        const client = await GraphQLClient.createInstance(uri);
        const response = await client.mutate<GenericResponse>(
            DELETE_CYCLE_MUTATION,
            params,
            MutationContext.deleteCycle,
            signal
        );
        return response;
    }

    async recalculateCycle(params: CycleRequest, signal?: AbortSignal) {
        const client = await GraphQLClient.createInstance(uri);
        const response = await client.mutate<GenericResponse>(
            RECALCULATE_CYCLE_MUTATION,
            params,
            MutationContext.recalculateCycle,
            signal
        );
        return response;
    }

    async getAllCycles(params: CyclesRequest, signal?: AbortSignal) {
        const client = await GraphQLClient.createInstance(uri);
        const response = await client.query<CyclesResponse>(
            GET_ALL_CYCLES_QUERY,
            params,
            QueryContext.getAllCycles,
            signal
        );
        return response;
    }

    async getCycleById(params: CycleRequest, signal?: AbortSignal) {
        const client = await GraphQLClient.createInstance(uri);
        const response = await client.query<CycleResponse>(
            GET_CYCLE_BY_ID_QUERY,
            params,
            QueryContext.getCycleById,
            signal
        );
        return response;
    }

    async getGroupTypeCycle(signal?: AbortSignal) {
        const client = await GraphQLClient.createInstance(uri);
        const response = await client.query<any>(
            GET_GROUP_TYPE_CYCLE_QUERY,
            {},
            QueryContext.getGroupTypeCycle,
            signal
        );
        return response;
    }

    async getProviderGroupsForCycleCreation(params: ProviderGroupsForCycleCreationRequest, signal?: AbortSignal) {
        const client = await GraphQLClient.createInstance(uri);
        const response = await client.query<ProviderGroupsForCycleCreationResponse>(
            GET_PROVIDER_GROUPS_FOR_CYCLE_CREATION_QUERY,
            params,
            QueryContext.getProviderGroupsForCycleCreation,
            signal
        );
        return response;
    }
}
