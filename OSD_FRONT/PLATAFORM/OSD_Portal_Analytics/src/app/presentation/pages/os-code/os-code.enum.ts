export enum OsCodeFilter {
    search = 'search',
    client = 'idExternalEnterprise',
    numberPage = 'numberPage',
    totalRow = 'totalRow',
    field = 'field',
    order = 'order'
}

export enum OsCodeField {
    client = 'idExternalEnterprise',
    clientName = 'clientName',
    type = 'idType',
    category = 'category',
    osCode = 'idCodeOs',    
    codes = 'codes',
    kpi = 'kpi'
}

export enum OsCodeCategoryField {
    idCategory = 'idCategory',
    client = 'idExternalEnterprise',
    name = 'category',
    type = 'idType',
    kpis = 'idKpiStandard',
    codes = 'codes',
    allCodes = 'allCodes'
}