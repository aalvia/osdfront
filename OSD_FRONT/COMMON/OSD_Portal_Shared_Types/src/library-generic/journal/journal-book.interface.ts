import { GenericResponse, PaginationRequest } from '..';

export interface JournalBookControllerInterface {
    createJournalBook(data?: CreateUpdateJournalBookRequest): Promise<GenericResponse>;
    getAllJournalBooks(data?: JournalBookRequest): Promise<JournalBookResponse>;
    updateJournalBook(data?: CreateUpdateJournalBookRequest): Promise<GenericResponse>;
    deleteJournalBook(data?: DeleteJournalBookRequest): Promise<GenericResponse>;
    getClientsJournalBook(): Promise<ClientsJournalBookResponse>;
}

export interface JournalBookInterface {
    createJournalBook(data?: CreateUpdateJournalBookRequest, signal?: AbortSignal): Promise<GenericResponse>;
    getAllJournalBooks(data?: JournalBookRequest, signal?: AbortSignal): Promise<JournalBookResponse>;
    updateJournalBook(data?: CreateUpdateJournalBookRequest, signal?: AbortSignal): Promise<GenericResponse>;
    deleteJournalBook(data?: DeleteJournalBookRequest, signal?: AbortSignal): Promise<GenericResponse>;
    getClientsJournalBook(signal?: AbortSignal): Promise<ClientsJournalBookResponse>;
}

export interface JournalBookBase {
    idBookName?: string;
}

export interface JournalBookData extends JournalBookBase {
    name?: string;
    code?: string;
    description?: string;
    idExternalEnterprise?: string;
    status?: boolean | string;
}

export interface JournalBookDetailData extends JournalBookData { }

export interface JournalBookResponse extends GenericResponse {
    data?: JournalBookData[];
}

export interface JournalBookRequest extends PaginationRequest, JournalBookBase {
    idExternalEnterprise?: string;
    search?: string;
}

export interface CreateJournalBookRequest extends JournalBookDetailData, JournalBookBase { }

export interface UpdateJournalBookRequest extends CreateJournalBookRequest { }

export interface CreateUpdateJournalBookRequest extends UpdateJournalBookRequest { }

export interface DeleteJournalBookRequest extends JournalBookBase { }

export interface JournalBookDetailResponse extends GenericResponse {
    data?: JournalBookDetailData
}

export interface JournalBookDetailRequest extends JournalBookRequest { }

export interface ClientsJournalBookData {
    idExternalEnterprise?: string;
    nameClient?: string;
}

export interface ClientsJournalBookResponse extends GenericResponse {
    data?: ClientsJournalBookData[]
}