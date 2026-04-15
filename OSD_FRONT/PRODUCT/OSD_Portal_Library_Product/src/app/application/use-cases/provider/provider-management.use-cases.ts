import { callApi } from 'library-generic';
import { GenericResponse, PaginationRequest } from 'shared-types';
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
    ProviderInterface,
    QueryContext,
    SaveManagementRequest,
    TypesClientRequest,
    TypesClientResponse,
    UsersByGroupRequest,
    UsersByGroupResponse,
} from 'shared-types-product';

const pagination: PaginationRequest = {
    numberPage: +process.env.REACT_APP_NUMBER_PAGE,
    totalRow: +process.env.REACT_APP_TOTAL_ROW,
};

export const getTypesForClient = async (
    inter: ProviderInterface,
    data: TypesClientRequest
): Promise<TypesClientResponse> => {
    return callApi<QueryContext.getTypesForClient, TypesClientResponse, TypesClientRequest>(
        inter,
        QueryContext.getTypesForClient,
        data
    );
};

export const getGroupsByClient = async (
    inter: ProviderInterface,
    data: GroupsClientManagementRequest
): Promise<GroupsClientManagementResponse> => {
    return callApi<QueryContext.getGroupsByClient, GroupsClientManagementResponse, GroupsClientManagementRequest>(
        inter,
        QueryContext.getGroupsByClient,
        data
    );
};

export const getUsersByGroup = async (
    inter: ProviderInterface,
    data: UsersByGroupRequest
): Promise<UsersByGroupResponse> => {
    return callApi<QueryContext.getUsersByGroup, UsersByGroupResponse, UsersByGroupRequest>(
        inter,
        QueryContext.getUsersByGroup,
        data
    );
};

export const getAllManagements = async (
    inter: ProviderInterface,
    data: ManagementRequest = pagination
): Promise<ManagementResponse> => {
    return callApi<QueryContext.getAllManagements, ManagementResponse, ManagementRequest>(
        inter,
        QueryContext.getAllManagements,
        data
    );
};

export const getManagementById = async (
    inter: ProviderInterface,
    data: ManagementDetailRequest
): Promise<ManagementDetailResponse> => {
    return callApi<QueryContext.getManagementById, ManagementDetailResponse, ManagementDetailRequest>(
        inter,
        QueryContext.getManagementById,
        data
    );
};

export const updateManagement = async (
    inter: ProviderInterface,
    data: CreateUpdateManagementRequest
): Promise<GenericResponse> => {
    return callApi<MutationContext.updateManagement, GenericResponse, CreateUpdateManagementRequest>(
        inter,
        MutationContext.updateManagement,
        data
    );
};

export const changeStatusManagement = async (
    inter: ProviderInterface,
    data: ChangeStatusManagementRequest
): Promise<GenericResponse> => {
    return callApi<MutationContext.changeStatusManagement, GenericResponse, ChangeStatusManagementRequest>(
        inter,
        MutationContext.changeStatusManagement,
        data
    );
};

export const saveManagementsByGroup = async (
    inter: ProviderInterface,
    data: SaveManagementRequest
): Promise<GenericResponse> => {
    return callApi<MutationContext.saveManagementsByGroup, GenericResponse, SaveManagementRequest>(
        inter,
        MutationContext.saveManagementsByGroup,
        data
    );
};

export const getGroupsByClientSecondary = async (
    inter: ProviderInterface,
    data: GroupsClientManagementRequest
): Promise<GroupsClientManagementResponse> => {
    return callApi<QueryContext.getGroupsByClient, GroupsClientManagementResponse, GroupsClientManagementRequest>(
        inter,
        `${QueryContext.getGroupsByClient}_getGroupsByClientSecondary`,
        data
    );
};
