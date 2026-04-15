import { GenericResponse } from 'shared-types';
import {
    ContractDetailRequest,
    ContractDetailResponse,
    ContractRequest,
    ContractResponse,
    CreateUpdateContractRequest,
    DeleteContractRequest,
    MutationContext,
    ProviderContractInterface,
    QueryContext,
    UpdateContractStatusRequest,
} from 'shared-types-product';

import { environment } from '../../../../environments/environment';
import {
    CREATE_CONTRACT_MUTATION,
    DELETE_CONTRACT_MUTATION,
    GET_ALL_CONTRACTS_QUERY,
    GET_CONTRACT_BY_ID_QUERY,
    GraphQLClientProduct as GraphQLClient,
    UPDATE_CONTRACT_MUTATION,
    UPDATE_CONTRACT_STATUS_MUTATION,
} from '../../adapters';

const { PROVIDER_API } = environment;

const { PROTOCOL, IP_DOMAIN, PORT, BASE_PATH } = PROVIDER_API;

export class ProviderContractRepository implements ProviderContractInterface {
    async createContract(params: CreateUpdateContractRequest, signal?: AbortSignal) {
        const uri = `${PROTOCOL}://${IP_DOMAIN}${PORT}${BASE_PATH}`;
        const client = await GraphQLClient.createInstance(uri);
        const response = await client.mutate<GenericResponse>(
            CREATE_CONTRACT_MUTATION,
            params,
            MutationContext.createContract,
            signal
        );
        return response;
    }

    async getAllContracts(params: ContractRequest, signal?: AbortSignal) {
        const uri = `${PROTOCOL}://${IP_DOMAIN}${PORT}${BASE_PATH}`;
        const client = await GraphQLClient.createInstance(uri);
        const response = await client.query<ContractResponse>(
            GET_ALL_CONTRACTS_QUERY,
            params,
            QueryContext.getAllContracts,
            signal
        );
        return response;
    }

    async getContractById(params: ContractDetailRequest, signal?: AbortSignal) {
        const uri = `${PROTOCOL}://${IP_DOMAIN}${PORT}${BASE_PATH}`;
        const client = await GraphQLClient.createInstance(uri);
        const response = await client.query<ContractDetailResponse>(
            GET_CONTRACT_BY_ID_QUERY,
            params,
            QueryContext.getContractById,
            signal
        );
        return response;
    }

    async updateContract(params: CreateUpdateContractRequest, signal?: AbortSignal) {
        const uri = `${PROTOCOL}://${IP_DOMAIN}${PORT}${BASE_PATH}`;
        const client = await GraphQLClient.createInstance(uri);
        const response = await client.mutate<GenericResponse>(
            UPDATE_CONTRACT_MUTATION,
            params,
            MutationContext.updateContract,
            signal
        );
        return response;
    }

    async deleteContract(params: DeleteContractRequest, signal?: AbortSignal) {
        const uri = `${PROTOCOL}://${IP_DOMAIN}${PORT}${BASE_PATH}`;
        const client = await GraphQLClient.createInstance(uri);
        const response = await client.mutate<GenericResponse>(
            DELETE_CONTRACT_MUTATION,
            params,
            MutationContext.deleteContract,
            signal
        );
        return response;
    }

    async updateContractStatus(params: UpdateContractStatusRequest, signal?: AbortSignal) {
        const uri = `${PROTOCOL}://${IP_DOMAIN}${PORT}${BASE_PATH}`;
        const client = await GraphQLClient.createInstance(uri);
        const response = await client.mutate<GenericResponse>(
            UPDATE_CONTRACT_STATUS_MUTATION,
            params,
            MutationContext.updateContractStatus,
            signal
        );
        return response;
    }
}
