import { callApi } from 'library-generic';
import { GenericResponse } from 'shared-types';
import {
    CreateCycleRequest,
    CycleRequest,
    CycleResponse,
    CyclesRequest,
    CyclesResponse,
    MutationContext,
    ProviderGroupsForCycleCreationRequest,
    ProviderGroupsForCycleCreationResponse,
    ProviderInterface,
    QueryContext,
} from 'shared-types-product';

export const createCycle = async (inter: ProviderInterface, data: CreateCycleRequest): Promise<GenericResponse> => {
    return callApi<MutationContext.createCycle, GenericResponse, CreateCycleRequest>(
        inter,
        MutationContext.createCycle,
        data
    );
};

export const deleteCycle = async (inter: ProviderInterface, data: CycleRequest): Promise<GenericResponse> => {
    return callApi<MutationContext.deleteCycle, GenericResponse, CycleRequest>(
        inter,
        MutationContext.deleteCycle,
        data
    );
};

export const recalculateCycle = async (inter: ProviderInterface, data: CycleRequest): Promise<GenericResponse> => {
    return callApi<MutationContext.recalculateCycle, GenericResponse, CycleRequest>(
        inter,
        MutationContext.recalculateCycle,
        data
    );
};

export const getAllCycles = async (inter: ProviderInterface, data: CyclesRequest): Promise<CyclesResponse> => {
    return callApi<QueryContext.getAllCycles, CyclesResponse, CyclesRequest>(inter, QueryContext.getAllCycles, data);
};

export const getCycleById = async (inter: ProviderInterface, data: CycleRequest): Promise<CycleResponse> => {
    return callApi<QueryContext.getCycleById, CycleResponse, CycleRequest>(inter, QueryContext.getCycleById, data);
};

export const getGroupTypeCycle = async (inter: ProviderInterface): Promise<any> => {
    return callApi<QueryContext.getGroupTypeCycle, any>(inter, QueryContext.getGroupTypeCycle);
};

export const getProviderGroupsForCycleCreation = async (
    inter: ProviderInterface,
    data: ProviderGroupsForCycleCreationRequest
): Promise<ProviderGroupsForCycleCreationResponse> => {
    return callApi<
        QueryContext.getProviderGroupsForCycleCreation,
        ProviderGroupsForCycleCreationResponse,
        ProviderGroupsForCycleCreationRequest
    >(inter, QueryContext.getProviderGroupsForCycleCreation, data);
};
