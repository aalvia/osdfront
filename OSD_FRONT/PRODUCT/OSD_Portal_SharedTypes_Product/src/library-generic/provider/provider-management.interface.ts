import {
    ClientBaseRequest,
    DateField,
    DropdownOption,
    FilteredRequest,
    GenericRequestFields,
    GenericResponse,
    PaginationRequest,
    SortedRequest,
} from 'shared-types';

import { ManagementField } from '../../ui-components';

export interface ProviderManagementControllerInterface {
    getAllManagements(data?: ManagementRequest): Promise<ManagementResponse>;
    getManagementById(data?: ManagementDetailRequest): Promise<ManagementDetailResponse>;
    updateManagement(data?: CreateUpdateManagementRequest): Promise<GenericResponse>;
    changeStatusManagement(data?: ChangeStatusManagementRequest, signal?: AbortSignal): Promise<GenericResponse>;
    saveManagementsByGroup(data?: SaveManagementRequest): Promise<GenericResponse>;
    getTypesForClient(data?: TypesClientRequest): Promise<TypesClientResponse>;
    getGroupsByClient(data: GroupsClientManagementRequest): Promise<GroupsClientManagementResponse>;
    getUsersByGroup(data?: UsersByGroupRequest): Promise<UsersByGroupResponse>;
    getGroupsByClientSecondary(data: GroupsClientManagementRequest): Promise<GroupsClientManagementResponse>;
}

export interface ProviderManagementInterface {
    getAllManagements(data?: ManagementRequest, signal?: AbortSignal): Promise<ManagementResponse>;
    getManagementById(data?: ManagementDetailRequest, signal?: AbortSignal): Promise<ManagementDetailResponse>;
    updateManagement(data?: CreateUpdateManagementRequest, signal?: AbortSignal): Promise<GenericResponse>;
    changeStatusManagement(data?: ChangeStatusManagementRequest, signal?: AbortSignal): Promise<GenericResponse>;
    saveManagementsByGroup(data?: SaveManagementRequest, signal?: AbortSignal): Promise<GenericResponse>;
    getTypesForClient(data?: TypesClientRequest, signal?: AbortSignal): Promise<TypesClientResponse>;
    getGroupsByClient(
        data: GroupsClientManagementRequest,
        signal?: AbortSignal
    ): Promise<GroupsClientManagementResponse>;
    getUsersByGroup(data?: UsersByGroupRequest, signal?: AbortSignal): Promise<UsersByGroupResponse>;
}

export interface GroupDataRaw {
    [ManagementField.IdGroup]?: string;
    [ManagementField.Group]?: string;
}

export interface ProviderData extends GroupDataRaw {
    [ManagementField.FirstName]?: string;
    [ManagementField.LastName]?: string;
    [ManagementField.FullName]?: string;
    [ManagementField.Id]?: string;
    raw?: GroupDataRaw;
}

export interface ManagementData extends ProviderData {
    idPms?: string;
    [ManagementField.PmsType]?: string;
    [ManagementField.PmsStatus]?: boolean | string;
    [ManagementField.SelectedItems]?: ProviderData[];
}

export interface ManagementDetailData extends ManagementData {
    [ManagementField.Type]?: string;
    [ManagementField.Specialty]?: string;
    [DateField.StartDate]?: string;
    [DateField.EndDate]?: string;
    [ManagementField.Reference]?: string;
    [ManagementField.Notes]?: string;
    [ManagementField.IdUser]?: string;
    idsProviders?: string;
}

export interface ManagementResponse extends GenericResponse {
    data?: ManagementData[];
}

export interface ManagementRequest extends PaginationRequest, FilteredRequest, SortedRequest {
    type?: string;
}

export interface CreateManagementRequest extends ManagementDetailData {
    formOrigin?: string;
    [GenericRequestFields.Client]?: string;
}

export interface UpdateManagementRequest extends CreateManagementRequest {}

export interface CreateUpdateManagementRequest extends UpdateManagementRequest {}

export interface ManagementDetailResponse extends GenericResponse {
    data?: ManagementDetailData;
}

export interface ManagementDetailRequest {
    [ManagementField.Id]: string;
    [ManagementField.IdGroup]?: string;
}

export interface ChangeStatusManagementRequest {
    [ManagementField.Id]: string;
    [GenericRequestFields.Status]?: number;
}

export interface TypesClientData {
    code?: string;
    [ManagementField.PmsType]?: string;
}

export interface TypesClientResponse extends GenericResponse {
    data?: TypesClientData;
}

export interface TypesClientRequest {
    [GenericRequestFields.Client]?: string;
}

export interface ManagementGroup {
    [ManagementField.Id]?: string;
    [ManagementField.IdGroup]?: string;
}

export interface SaveManagementRequest {
    providersData?: ManagementGroup[];
}

export interface UserClientManagementData {
    userName?: string;
    [ManagementField.IdUser]?: string;
    [ManagementField.FullName]?: string;
}

export interface UsersClientManagementResponse extends GenericResponse {
    data?: UserClientManagementData[];
}

export interface GroupsClientManagementData {
    [ManagementField.IdGroup]?: string;
    [ManagementField.Group]?: string;
}

export interface GroupsClientManagementResponse extends GenericResponse {
    data?: GroupsClientManagementData[];
}

export interface UsersByGroupRequest extends ClientBaseRequest {
    [ManagementField.IdGroup]?: string;
}

export interface UsersByGroupResponse extends GenericResponse {
    data?: DropdownOption[];
}

export interface GroupsClientManagementRequest {
    [GenericRequestFields.Client]?: string;
}
