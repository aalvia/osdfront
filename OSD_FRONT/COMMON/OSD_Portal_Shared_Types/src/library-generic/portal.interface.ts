import { GenericResponse } from "./generic-response.interface";

export interface PortalInterface {
    getRulesPassword(): Promise<RulesPasswordResponse>;
}

export interface RulesPassword {
    regex: string;
    label: string;
}

export interface RulesPasswordResponse extends GenericResponse {
    data?: RulesPassword
}