import { UUID } from '../uuid.enums';

export interface PaginationRequest {
    [GenericRequestFields.PageNumber]?: number;
    [GenericRequestFields.PageSize]?: number;
}

export interface SortedRequest {
    [GenericRequestFields.Field]?: string;
    [GenericRequestFields.Order]?: string;
}

export interface FilteredRequest {
    [GenericRequestFields.Search]?: string;
    [GenericRequestFields.Status]?: boolean;
    [GenericRequestFields.Client]?: UUID;
}

export enum GenericFilter {
    idExternalEnterprise = 'idExternalEnterprise',
    search = 'search',
    numberPage = 'numberPage',
    totalRow = 'totalRow',
    field = 'field',
    order = 'order',
}

export enum GenericRequestFields {
    Client = 'idExternalEnterprise',
    Search = 'search',
    PageNumber = 'numberPage',
    PageSize = 'totalRow',
    Field = 'field',
    Order = 'order',
    Status = 'status',
}
