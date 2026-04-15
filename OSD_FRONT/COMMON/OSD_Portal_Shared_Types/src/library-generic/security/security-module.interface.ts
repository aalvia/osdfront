import {
    GenericResponse
} from '..';

export interface SecurityModuleControllerInterface {
    getAllModules(): Promise<ModuleResourceResponse>;
    getAllChildrenByModule(data?: ChildrenModuleResourceRequest): Promise<ChildrenModuleResourceResponse>;
    insertModule(data?: CreateUpdateModuleResourceRequest): Promise<GenericResponse>;
    updateModule(data?: CreateUpdateModuleResourceRequest): Promise<GenericResponse>;
    deleteModule(data?: InactivateModuleRequest): Promise<GenericResponse>;
}

export interface SecurityModuleInterface {
    getAllModules(signal?: AbortSignal): Promise<ModuleResourceResponse>;
    getAllChildrenByModule(data?: ChildrenModuleResourceRequest, signal?: AbortSignal): Promise<ChildrenModuleResourceResponse>;
    insertModule(data?: CreateUpdateModuleResourceRequest, signal?: AbortSignal): Promise<GenericResponse>;
    updateModule(data?: CreateUpdateModuleResourceRequest, signal?: AbortSignal): Promise<GenericResponse>;
    deleteModule(data?: InactivateModuleRequest, signal?: AbortSignal): Promise<GenericResponse>
}
export interface InactivateModuleRequest {
    idModule: string;
    idParent: string
}

export interface ModuleResourceBase {
    idModule?: string
    idLegacy?: string
    name?: string
    url?: string
}

export interface ModuleResourceData extends ModuleResourceBase {
    nameLegacy?: string
}

export interface ChildrenModuleResourceData extends ModuleResourceData {
    idParent?: string
    icon?: string
    orderNo?: number
    asset?: string
    resource?: string
    microservice?: string
    controller?: string
    resourceName?: string
    idResource?: string
}

export interface ModuleResourceResponse extends GenericResponse {
    data?: ModuleResourceData[]
}

export interface ChildrenModuleResourceResponse extends GenericResponse {
    data?: ChildrenModuleResourceData[]
}

export interface ChildrenModuleResourceRequest {
    idResource: string
}

export interface CreateModuleResourceRequest extends ChildrenModuleResourceData { }
export interface UpdateModuleResourceRequest extends CreateModuleResourceRequest { }
export interface CreateUpdateModuleResourceRequest extends UpdateModuleResourceRequest { }