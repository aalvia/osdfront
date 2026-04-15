import {
    DateField,
    DropdownOption,
    FilteredRequest,
    GenericRequestFields,
    GenericResponse,
    PaginationRequest,
    SortedRequest,
    UUID,
} from 'shared-types';

import { CycleField, CycleStatus } from '../../ui-components/providers/compensation.enum';

export interface ProviderCycleControllerInterface {
    createCycle(data: CreateCycleRequest): Promise<GenericResponse>;
    deleteCycle(data: CycleRequest): Promise<GenericResponse>;
    recalculateCycle(data: CycleRequest): Promise<GenericResponse>;
    getAllCycles(data: CyclesRequest): Promise<CyclesResponse>;
    getCycleById(data: CycleRequest): Promise<CycleResponse>;
    getGroupTypeCycle(): Promise<any>;
    getProviderGroupsForCycleCreation(
        data: ProviderGroupsForCycleCreationRequest
    ): Promise<ProviderGroupsForCycleCreationResponse>;
}

export interface ProviderCycleInterface {
    createCycle(data: CreateCycleRequest, signal?: AbortSignal): Promise<GenericResponse>;
    deleteCycle(data: CycleRequest, signal?: AbortSignal): Promise<GenericResponse>;
    recalculateCycle(data: CycleRequest, signal?: AbortSignal): Promise<GenericResponse>;
    getAllCycles(data: CyclesRequest, signal?: AbortSignal): Promise<CyclesResponse>;
    getCycleById(data: CycleRequest, signal?: AbortSignal): Promise<CycleResponse>;
    getGroupTypeCycle(): Promise<any>;
    getProviderGroupsForCycleCreation(
        data: ProviderGroupsForCycleCreationRequest,
        signal?: AbortSignal
    ): Promise<ProviderGroupsForCycleCreationResponse>;
}

export interface CycleData {
    [CycleField.Id]?: UUID;
    [GenericRequestFields.Client]?: UUID;
    [CycleField.Description]: string;
    [DateField.StartDate]: string;
    [DateField.EndDate]: string;
    [CycleField.ProviderGroups]: string[];
    [CycleField.Types]: string[];
    [CycleField.PayrollType]: UUID;
    [CycleField.CalculationType]?: string;
    [CycleField.PaidToDate]?: number;
    [CycleField.RangeType]?: UUID;
    [CycleField.Status]?: CycleStatus;
    idNotification?: string;
}

export interface CyclesRequest extends PaginationRequest, FilteredRequest, SortedRequest {}

export interface CyclesResponse extends GenericResponse {
    data?: CycleData[];
}

export interface CycleRequest {
    [CycleField.Id]: UUID;
}

export interface CycleResponse extends GenericResponse {
    data?: CycleData;
}

export interface CreateCycleRequest extends CycleData {}

export interface ProviderGroupsForCycleCreationRequest {
    [GenericRequestFields.Client]: UUID;
    [DateField.StartDate]: string;
    [DateField.EndDate]: string;
    [CycleField.Types]: UUID[];
    [CycleField.RangeType]: UUID;
    [CycleField.PayrollType]: string;
    [CycleField.CalculationType]: string;
}

export interface ProviderGroupsForCycleCreationResponse extends GenericResponse {
    data?: DropdownOption[];
}
