import { DateField, GenericResponse } from 'shared-types';

import { ContractField, ContractRuleField, ManagementField } from '../../ui-components';

export interface ProviderContractControllerInterface {
    createContract(data?: CreateUpdateContractRequest): Promise<GenericResponse>;
    getAllContracts(data?: ContractRequest): Promise<ContractResponse>;
    getContractById(data?: ContractDetailRequest): Promise<ContractDetailResponse>;
    updateContract(data?: CreateUpdateContractRequest): Promise<GenericResponse>;
    deleteContract(data?: DeleteContractRequest): Promise<GenericResponse>;
    updateContractStatus(data?: UpdateContractStatusRequest): Promise<GenericResponse>;
}

export interface ProviderContractInterface {
    createContract(data?: CreateUpdateContractRequest, signal?: AbortSignal): Promise<GenericResponse>;
    getAllContracts(data?: ContractRequest, signal?: AbortSignal): Promise<ContractResponse>;
    getContractById(data?: ContractDetailRequest, signal?: AbortSignal): Promise<ContractDetailResponse>;
    updateContract(data?: CreateUpdateContractRequest, signal?: AbortSignal): Promise<GenericResponse>;
    deleteContract(data?: DeleteContractRequest, signal?: AbortSignal): Promise<GenericResponse>;
    updateContractStatus(data?: UpdateContractStatusRequest, signal?: AbortSignal): Promise<GenericResponse>;
}

export interface ContractBase {
    [ManagementField.IdGroup]?: string;
    [ContractField.Id]?: string;
}

export interface ContractData extends ContractBase {
    [ContractField.Description]?: string;
    [ContractField.Type]?: string;
    [ContractField.Compensation]?: string;
    [ContractField.Frequency]?: string;
    [DateField.StartDate]?: string;
    [DateField.EndDate]?: string;
    [ContractField.Status]?: boolean;
}

export interface ContractRule {
    [ContractRuleField.Id]?: string;
    [ContractRuleField.Priority]?: number;
    [ContractRuleField.Type]?: string;
    [ContractRuleField.Percentage]?: number;
    [ContractRuleField.Amount]?: number;
    [ContractRuleField.Min]?: number;
    [ContractRuleField.Max]?: number;
    [ContractRuleField.Frequency]?: string;
    [DateField.StartDate]?: string;
    [DateField.EndDate]?: string;
}

export interface ContractDetailData extends ContractData {
    [ContractField.Rules]?: ContractRule[];
}

export interface ContractResponse extends GenericResponse {
    data?: ContractData[];
}

export interface ContractDetailResponse extends GenericResponse {
    data?: ContractDetailData;
}

export interface UpdateContractStatusRequest {
    [ContractField.Id]: string;
    [ManagementField.IdGroup]: string;
    [ContractField.Status]: boolean;
}

export interface ContractRequest extends ContractBase {}

export interface ContractDetailRequest extends ContractRequest {}

export interface CreateContractRequest extends ContractDetailData, ContractBase {}

export interface UpdateContractRequest extends CreateContractRequest {}

export interface CreateUpdateContractRequest extends UpdateContractRequest {}

export interface DeleteContractRequest extends ContractBase {}
