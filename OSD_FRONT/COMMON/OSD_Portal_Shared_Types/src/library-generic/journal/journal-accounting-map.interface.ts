import { GenericResponse, PaginationRequest } from '..';

export interface JournalAccountingMapControllerInterface {
    insertAccountMap(data?: CreateUpdateAccountMapRequest): Promise<GenericResponse>;
    getAllAccountsMap(data?: AccountMapRequest): Promise<AccountMapResponse>;
    getAccountMapById(data?: AccountMapDetailRequest): Promise<AccountMapDetailResponse>;
    updateAccountMap(data?: UpdateAccountMapRequest): Promise<GenericResponse>;
    deleteAccountMap(data?: DeleteAccountMapRequest): Promise<GenericResponse>;
    getAccountsByClient(data: AccountClientRequest): Promise<AccountClientResponse>;
    insertAccountNotMap(data?: CreateUpdateAccountNotMapRequest): Promise<GenericResponse>;
    getAllActiveAccounts(): Promise<AllAccountResponse>;
    insertInitialAccountMap(data?: AssignAccountRequest): Promise<GenericResponse>;
    getAllAccountsWithFilter(data?: GetAccountNotMapRequest): Promise<AccountNotMapResponse>;
    updateAccount(data?: CreateUpdateAccountNotMapRequest): Promise<GenericResponse>;
    deleteAccount(data?: CreateUpdateAccountNotMapRequest): Promise<GenericResponse>;
    getAccountNameByType(data: AccountNameTypeRequest): Promise<AccountNameTypeResponse>;

}

export interface JournalAccountingMapInterface {
    insertAccountMap(data?: CreateUpdateAccountMapRequest, signal?: AbortSignal): Promise<GenericResponse>;
    getAllAccountsMap(data?: AccountMapRequest, signal?: AbortSignal): Promise<AccountMapResponse>;
    getAccountMapById(data?: AccountMapDetailRequest, signal?: AbortSignal): Promise<AccountMapDetailResponse>;
    updateAccountMap(data?: CreateUpdateAccountMapRequest, signal?: AbortSignal): Promise<GenericResponse>;
    deleteAccountMap(data?: DeleteAccountMapRequest, signal?: AbortSignal): Promise<GenericResponse>;
    getAccountsByClient(data: AccountClientRequest, signal?: AbortSignal): Promise<AccountClientResponse>;
    insertAccountNotMap(data?: CreateUpdateAccountNotMapRequest, signal?: AbortSignal): Promise<GenericResponse>;
    getAllActiveAccounts(signal?: AbortSignal): Promise<AllAccountResponse>;
    insertInitialAccountMap(data?: AssignAccountRequest, signal?: AbortSignal): Promise<GenericResponse>;
    getAllAccountsWithFilter(data?: GetAccountNotMapRequest, signal?: AbortSignal): Promise<AccountNotMapResponse>;
    updateAccount(data?: CreateUpdateAccountNotMapRequest, signal?: AbortSignal): Promise<GenericResponse>;
    deleteAccount(data?: CreateUpdateAccountNotMapRequest, signal?: AbortSignal): Promise<GenericResponse>;
    getAccountNameByType(data?: AccountNameTypeRequest, signal?: AbortSignal): Promise<AccountNameTypeResponse>;

}

export interface AccountMapBase {
    idAccountClient?: string,

}

export interface AccountData {
    idAccount?: string,
    oName?: string,
    l0Name?: string,
    l1Name?: string,
    l2Name?: string,
    l3Name?: string,
}

export interface AccountMapData extends AccountMapBase, AccountData {
    idExternalEnterprise?: string,
    nameClient?: string;
}

export interface AccountMapDetailData extends AccountMapData {
}

export interface AccountMapResponse extends GenericResponse {
    data?: AccountMapData[];
}

export interface CreateAccountMapRequest extends AccountMapDetailData { }

export interface UpdateAccountMapRequest extends CreateAccountMapRequest { }

export interface CreateUpdateAccountMapRequest extends UpdateAccountMapRequest { }

export interface DeleteAccountMapRequest extends AccountMapBase { }

export interface AccountMapDetailResponse extends GenericResponse {
    data?: AccountMapDetailData
}

export interface AccountMapDetailRequest extends AccountMapBase { }

export interface AccountMapRequest extends PaginationRequest {
    search?: string;
    idExternalEnterprise?: string;
    isMap?: boolean;
}

export interface GetAllAccountsWithIdRequest {
    idExternalEnterprise: string;
}

export interface AccountClientData extends AccountData { }

export interface AccountClientResponse extends GenericResponse {
    data?: AccountClientData;
}

export interface AccountClientRequest {
    idExternalEnterprise?: string;
}

export interface AccountNotMapBase {
    idAccount?: string;
    oName?: string;
    description?: string;
}

export interface CreateAccountNotMapRequest extends AccountNotMapBase { }

export interface UpdateAccountNotMapRequest extends CreateAccountNotMapRequest { }

export interface CreateUpdateAccountNotMapRequest extends UpdateAccountNotMapRequest {
    isActive?: boolean
}

export interface AllAccountResponse extends GenericResponse {
    data?: AccountNotMapBase[]
}

export interface AssignAccountRequest {
    idExternalEnterprise?: string;
    idAccount?: string;
}

export interface AccountNotMapData {
    idAccount?: string;
    oName?: string;
    description?: string;
    status?: string;
}

export interface AccountNotMapResponse extends GenericResponse {
    data?: AccountNotMapData[]
}

export interface GetAccountNotMapRequest extends PaginationRequest {
    search?: string;
}

export interface AccountNameTypeRequest {
    type?: string;
    search?: string;
    idAccount?: string;
}

export interface AccountNameTypeResponse extends GenericResponse {
    data?: string[]
}