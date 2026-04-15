export enum PayorField {
    serverName = 'nameServerEndpoint',
    payorName = 'idPayorGroup',
    osdPayor = 'osdPayor'
}

export interface PayorNameData {
    idPayor: string;
    payorName: string;
}

export enum PayorFilter {
    search = 'search',
    client = 'idExternalEnterprise',
    numberPage = 'numberPage',
    totalRow = 'totalRow',
    payorsType = 'payorsType',
    field = 'field',
    order = 'order'
}
