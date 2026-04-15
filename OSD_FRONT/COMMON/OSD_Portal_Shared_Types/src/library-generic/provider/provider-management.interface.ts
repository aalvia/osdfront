import { GenericRequestFields, GenericResponse } from '../';
import { ManagementField } from '../../ui-components';

export interface ProviderManagementControllerInterface {
    getGroupsByClient(data: GroupsClientManagementRequest): Promise<GroupsClientManagementResponse>;
    getGroupsByClientSecondary(data: GroupsClientManagementRequest): Promise<GroupsClientManagementResponse>;
}

export interface ProviderManagementInterface {
    getGroupsByClient(data: GroupsClientManagementRequest, signal?: AbortSignal): Promise<GroupsClientManagementResponse>;
}

export interface GroupsClientManagementData {
    [ManagementField.IdGroup]?: string;
    [ManagementField.Group]?: string;
}

export interface GroupsClientManagementResponse extends GenericResponse {
    data?: GroupsClientManagementData[];
}

export interface GroupsClientManagementRequest {
    [GenericRequestFields.Client]?: string;
}
