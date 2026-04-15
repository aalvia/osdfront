import {
    CatalogAnalyticsControllerInterface,
    CatalogConnectionControllerInterface,
    CatalogConnectionInterface,
    CatalogKey,
    CatalogPaymentControllerInterface,
    CatalogSecurityControllerInterface,
    CatalogShardControllerInterface,
    GenericResponse,
    GenericResponseData,
    PaginationRequest,
} from '../';
import { DynamicForm, FileDocument } from '../../ui-components';
import { CatalogAnalyticsControllerContext } from './analytics/context';
import { CatalogConnectionControllerContext } from './connection/context';
import { CatalogPaymentControllerContext } from './payment/context';
import { CatalogShardControllerContext } from './shard/context';

export const CatalogContext = {
    ...CatalogAnalyticsControllerContext,
    ...CatalogConnectionControllerContext,
    ...CatalogPaymentControllerContext,
    ...CatalogShardControllerContext,
    getCatalogComponentsVisibility: 'getCatalogComponentsVisibility',
    getCatalogRecurrence: 'getCatalogRecurrence',
} as const;

export type CatalogContext = typeof CatalogContext;

export interface ElementIteration<T = Record<string, any>> {
    code: string;
    name?: string;
    description?: string;
    active?: boolean;
    extraData?: T;
}

export interface CatalogBaseCancelTokenInterface {
    onCancelGetCatalogData(): void;
    onCancelCreateMasterCatalog(): void;
    onCancelGetAllMasterCatalog(): void;
    onCancelGetDetailCatalogById(): void;
    onCancelUpdateMasterCatalog(): void;
    onCancelInactiveMasterCatalog(): void;
    onCancelInactiveDetailCatalog(): void;
}

export interface CatalogLevelCancelTokenInterface {
    onCancelGetCatalogDataLevel2(): void;
}

export interface CatalogCancelTokenInterface extends CatalogBaseCancelTokenInterface, CatalogLevelCancelTokenInterface {}

export interface CatalogBaseControllerInterface {
    getCatalogData?(data?: CatalogDataRequest): Promise<CatalogDataResponse>;
    getCatalogDataByName?(data?: CatalogDataRequest): Promise<CatalogDataResponse>;
    getCatalogDataItem?(params?: CatalogDataItemRequest): Promise<CatalogDataItemResponse>;
    createMasterCatalog?(data?: CreateUpdateModuleRequest): Promise<GenericResponse>;
    getAllMasterCatalog?(): Promise<ModuleResponse>;
    updateMasterCatalog?(data?: CreateUpdateModuleRequest): Promise<GenericResponse>;
    getDetailCatalogById?(data?: ModuleRequest): Promise<ModuleDetailResponse>;
    inactiveMasterCatalog?(data?: InactiveModuleRequest): Promise<GenericResponse>;
    inactiveDetailCatalog?(data?: InactiveDetailModuleRequest): Promise<GenericResponse>;
    getAllInputPhoneCode?(signal?: AbortSignal): Promise<InputPhoneCodeResponse>;
    getCatalogComponentsVisibility?(): Promise<CatalogDataResponse>;
    getCatalogRecurrence?(): Promise<CatalogDataResponse>;
    getIntegrationFormFields?(data: IntegrationFormFieldRequest): Promise<IntegrationFormFieldResponse>;
}

export interface CatalogLevelControllerInterface {
    getCatalogDataLevel2(data?: CatalogDataRequest, signal?: AbortSignal): Promise<CatalogDataResponse>;
}

export interface CatalogControllerInterface
    extends
        CatalogBaseControllerInterface,
        CatalogLevelControllerInterface,
        CatalogAnalyticsControllerInterface,
        CatalogConnectionControllerInterface,
        CatalogPaymentControllerInterface,
        CatalogSecurityControllerInterface,
        CatalogShardControllerInterface {}

export interface CatalogInterface extends Partial<CatalogConnectionInterface> {
    getCatalogData(params?: CatalogDataRequest, signal?: AbortSignal): Promise<CatalogDataResponse>;
    getCatalogDataByName(data?: CatalogDataRequest, signal?: AbortSignal): Promise<CatalogDataResponse>;
    getCatalogDataItem(params?: CatalogDataItemRequest, signal?: AbortSignal): Promise<CatalogDataItemResponse>;
    createMasterCatalog(data?: CreateUpdateModuleRequest, signal?: AbortSignal): Promise<GenericResponse>;
    getAllMasterCatalog(signal?: AbortSignal): Promise<ModuleResponse>;
    updateMasterCatalog(data?: CreateUpdateModuleRequest, signal?: AbortSignal): Promise<GenericResponse>;
    getDetailCatalogById(data?: ModuleRequest, signal?: AbortSignal): Promise<ModuleDetailResponse>;
    inactiveMasterCatalog(data?: InactiveModuleRequest, signal?: AbortSignal): Promise<GenericResponse>;
    inactiveDetailCatalog(data?: InactiveDetailModuleRequest, signal?: AbortSignal): Promise<GenericResponse>;
    getAllInputPhoneCode?(signal?: AbortSignal): Promise<InputPhoneCodeResponse>;
    getIntegrationFormFields(data: IntegrationFormFieldRequest, signal?: AbortSignal): Promise<IntegrationFormFieldResponse>;
}

export interface CatalogData {
    code?: string;
    name?: string;
    idDetailCatalog?: string;
    value?: string;
    idDetail?: string;
    nameCatalog?: string;
    orderLevel?: number;
    options?: CatalogData[];
}

export interface CatalogDataResponse extends GenericResponse {
    data?: CatalogData[];
}

export interface CatalogDataRequest {
    name?: CatalogKey | CatalogKey[];
}

export interface ModuleData {
    idDetailCatalog?: string;
    idMasterCatalog?: string;
    name?: string;
    description?: string;
    status?: string;
    value?: string;
    relationOrder?: number;
}

export interface ModuleDetailData extends ModuleData, GenericResponseData {}

export interface ModuleResponse extends GenericResponse {
    data?: ModuleData[];
}

export interface ModuleRequest extends PaginationRequest {
    idMasterCatalog?: string;
}

export interface CreateModuleMasterData {
    idMasterCatalog?: string;
    name?: string;
    description?: string;
}

export interface CreateModuleDetailData {
    name?: string;
    value?: string;
    level?: number;
    orderLevel?: number;
    relationOrder?: number;
}

export interface CreateModuleRequest extends ModuleData {
    masterData?: CreateModuleMasterData;
    details?: CreateModuleDetailData[];
}

export interface UpdateModuleRequest extends CreateModuleRequest {}

export interface CreateUpdateModuleRequest extends UpdateModuleRequest {}

export interface InactiveModuleRequest {
    idMasterCatalog?: string;
}

export interface InactiveDetailModuleRequest {
    idDetailCatalog?: string;
}

export interface ModuleDetailResponse extends GenericResponse {
    data?: ModuleDetailData[];
}

export interface ModuleDetailData extends GenericResponseData {
    idDetailCatalog: string;
    level: number;
    name: string;
    orderLevel: number;
    status: string;
    value: string;
}

export interface InputPhoneCodeData {
    code?: string;
    name?: string;
    phoneCode?: string;
    phoneMask?: string;
    flag?: FileDocument;
}

export interface InputPhoneCodeResponse extends GenericResponse {
    data?: InputPhoneCodeData;
}

export interface IntegrationFormFieldRequest {
    name?: CatalogKey | CatalogKey[] | string | string[];
}

export interface IntegrationFormFieldResponse extends GenericResponse {
    data: DynamicForm | DynamicForm[];
}

export interface CatalogData {
    code?: string;
    name?: string;
    idDetailCatalog?: string;
    value?: string;
    idDetail?: string;
    nameCatalog?: string;
    orderLevel?: number;
    options?: CatalogData[];
}

export interface CatalogDataItemResponse extends GenericResponse {
    data?: CatalogData;
}

export interface CatalogDataItemRequest {
    name?: string;
}
