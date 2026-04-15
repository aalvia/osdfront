import { callApi } from 'library-generic';
import { GenericResponse } from 'shared-types';
import {
    ContractDetailRequest,
    ContractDetailResponse,
    ContractRequest,
    ContractResponse,
    CreateUpdateContractRequest,
    DeleteContractRequest,
    MutationContext,
    ProviderInterface,
    QueryContext,
    UpdateContractStatusRequest,
} from 'shared-types-product';

export const getAllContracts = async (inter: ProviderInterface, data: ContractRequest): Promise<ContractResponse> => {
    return callApi<QueryContext.getAllContracts, ContractResponse, ContractRequest>(
        inter,
        QueryContext.getAllContracts,
        data
    );
};

export const getContractById = async (
    inter: ProviderInterface,
    data: ContractDetailRequest
): Promise<ContractDetailResponse> => {
    return callApi<QueryContext.getContractById, ContractDetailResponse, ContractDetailRequest>(
        inter,
        QueryContext.getContractById,
        data
    );
};

export const createContract = async (
    inter: ProviderInterface,
    data: CreateUpdateContractRequest
): Promise<GenericResponse> => {
    return callApi<MutationContext.createContract, GenericResponse, CreateUpdateContractRequest>(
        inter,
        MutationContext.createContract,
        data
    );
};

export const updateContract = async (
    inter: ProviderInterface,
    data: CreateUpdateContractRequest
): Promise<GenericResponse> => {
    return callApi<MutationContext.updateContract, GenericResponse, CreateUpdateContractRequest>(
        inter,
        MutationContext.updateContract,
        data
    );
};

export const updateContractStatus = async (
    inter: ProviderInterface,
    data: UpdateContractStatusRequest
): Promise<GenericResponse> => {
    return callApi<MutationContext.updateContractStatus, GenericResponse, UpdateContractStatusRequest>(
        inter,
        MutationContext.updateContractStatus,
        data
    );
};

export const deleteContract = async (
    inter: ProviderInterface,
    data: DeleteContractRequest
): Promise<GenericResponse> => {
    return callApi<MutationContext.deleteContract, GenericResponse, DeleteContractRequest>(
        inter,
        MutationContext.deleteContract,
        data
    );
};
