export enum Field {
    month = 'jeDate',
    description = 'description',
    book = 'idBook',
    client = 'client',
}

export enum SettingField {
    month = 'closeDate',
    client = 'idExternalEnterprise',
}

export enum BookField {
    name = 'name',
    code = 'code',
    description = 'description',
    client = 'idExternalEnterprise',
    clientName = 'nameClient',
    status = 'status',
}

export enum BookFilter {
    search = 'search',
    client = 'idExternalEnterprise',
}

export enum JournalFilter {
    year = 'year',
    client = 'idExternalEnterprise',
}
