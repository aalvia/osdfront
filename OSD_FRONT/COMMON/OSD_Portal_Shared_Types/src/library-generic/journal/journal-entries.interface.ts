import { ClientPrefixResponse, GenericResponse } from '..';

export interface JournalEntriesControllerInterface {
    getAllJournals(data: JournalListRequest): Promise<JournalListResponse>;
    insertJournal(data: CreateUpdateJournalRequest): Promise<GenericResponse>;
    updateJournal(data: CreateUpdateJournalRequest): Promise<GenericResponse>;
    deleteJournal(data: DeleteJournalRequest): Promise<GenericResponse>;
    getJournalById(data: JournalDetailRequest): Promise<JournalDetailResponse>;
    insertJournalDetail(data: InsertJournalDetailRequest): Promise<GenericResponse>;
    insertVendor(data: InsertVendorRequest): Promise<GenericResponse>;
    getAllVendors(data: VendorListRequest): Promise<VendorListResponse>;
    getAllAccounts(data: AccountRequest): Promise<AccountListResponse>;
    generateDoc(data: GenerateDocRequest): Promise<GenerateDocResponse>;
    getJournalsBookName(data: BookNameRequest): Promise<BookNamesListResponse>;
    getClientsWithJournal(): Promise<ClientPrefixResponse>;
    getAllAccountsWithId(): Promise<AccountListResponse>;
}

export interface JournalEntriesInterface {
    getAllJournals(data: JournalListRequest, signal?: AbortSignal): Promise<JournalListResponse>;
    insertJournal(data: CreateUpdateJournalRequest, signal?: AbortSignal): Promise<GenericResponse>;
    updateJournal(data: CreateUpdateJournalRequest, signal?: AbortSignal): Promise<GenericResponse>;
    deleteJournal(data: DeleteJournalRequest, signal?: AbortSignal): Promise<GenericResponse>;
    getJournalById(data: JournalDetailRequest, signal?: AbortSignal): Promise<JournalDetailResponse>;
    insertJournalDetail(data: InsertJournalDetailRequest, signal?: AbortSignal): Promise<GenericResponse>;
    insertVendor(data: InsertVendorRequest, signal?: AbortSignal): Promise<GenericResponse>;
    getAllVendors(data: VendorListRequest, signal?: AbortSignal): Promise<VendorListResponse>;
    getAllAccounts(data: AccountRequest, signal?: AbortSignal): Promise<AccountListResponse>;
    getAllAccountsWithId(signal?: AbortSignal): Promise<AccountListResponse>;
    generateDoc(data: GenerateDocRequest, signal?: AbortSignal): Promise<GenerateDocResponse>;
    getJournalsBookName(data: BookNameRequest, signal?: AbortSignal): Promise<BookNamesListResponse>;
    getClientsWithJournal(signal?: AbortSignal): Promise<ClientPrefixResponse>;
}

export interface CreateJournalRequest {
    jeDate: string;
    total?: string;
    description: string;
    idBook: string;
    nameBook: string;
    idExternalEnterprise?: string;
}

export interface CreateUpdateJournalRequest extends CreateJournalRequest {
    idJournalHeader?: string;
}

export interface JournalListData {
    idJournalHeader: string;
    idExternalEnterprise: string;
    jeDate: string;
    total: number;
    author: string;
    description: string;
    isActive: boolean;
    createBy: string;
    createdAt: string;
    idBook: string;
    nameBook: string;
    clientName: string;
}

export interface JournalListResponse extends GenericResponse {
    data?: JournalListData[];
}

export interface JournalListRequest {
    year?: string;
    idExternalEnterprise?: string;
}

export interface DeleteJournalRequest {
    idJournalHeader: string;
}

export interface JournalDetailRequest {
    idJournalHeader: string;
}

export interface JournalDetailData {
    idJournalDetail: string;
    idLocation: string;
    practiceName: string;
    nameLocation: string;
    isActive?: boolean;
    accountL2Name: string;
    accountOName: string;
    accountL0Name: string;
    accountL1Name: string;
    idAccount: string;
    idVendor: string;
    nameVendor: string;
    debit: string;
    credit: string;
    txnDescription: string;
    memo: string;
    priority: number;
}

export interface JournalDetailResponse extends GenericResponse {
    data?: JournalDetailData[];
}

export interface InsertJournalDetailRequest {
    idJournalHeader: string;
    data?: InsertJournalDetailData[];
}

export interface InsertJournalDetailData {
    idJournalHeader: string;
    idJournalDetail?: string;
    idLocation: string;
    accountL2Name: string;
    accountOName: string;
    accountL0Name: string;
    accountL1Name: string;
    idAccount: string;
    idVendor: string;
    debit: number;
    credit: number;
    txnDescription: string;
    memo: string;
    priority: number;
    nameLocation: string;
    practiceName: string;
    nameVendor: string;
    total?: number;
}

export interface InsertVendorRequest {
    idExternalEnterprise;
    name: string;
    phone: string;
    address: string;
    city: string;
}

export interface VendorListRequest {
    idExternalEnterprise?: string;
}

export interface VendorListData {
    idVendor: string;
    idExternalEnterprise: string;
    name: string;
    city: string;
    address: string;
    phone: string;
}

export interface VendorListResponse extends GenericResponse {
    data?: VendorListData[];
}

export interface AccountListRequest {
    idExternalEnterprise?: string;
}

export interface AccountListData {
    idAccount?: string;
    oName: string;
    l0Name: string;
    l1Name: string;
    l2Name: string;
}

export interface AccountListResponse extends GenericResponse {
    data?: AccountListData[];
}

export interface GenerateDocRequest {
    idJournalHeader?: string;
    idNotification?: string;
}

export interface GenerateDocData { }

export interface GenerateDocResponse extends GenericResponse {
    data?: GenerateDocData;
}

export interface BookNamesListData {
    idBookName: string;
    name: string;
    codeName: string;
}

export interface BookNamesListResponse extends GenericResponse {
    data?: BookNamesListData[];
}

export interface BookNameRequest {
    idExternalEnterprise?: string;
}

export interface AccountRequest {
    idExternalEnterprise?: string;
}
