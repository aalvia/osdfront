export enum ResourceProfileField {
    parent = 'idParent',
    module = 'idModule',
    name = 'name',
    url = 'url',
    icon = 'icon',
    isParent = 'isParent',
    idLegacy = 'idLegacy',
    asset = 'asset',
    microservice = 'microservice',
    controller = 'controller',
    resourceName = 'resourceName',
    order = 'orderNo'
}

export enum ResourceProfileFilter {
    search = 'search',
    module = 'idResource'
}

export enum ModuleLevel {
    main = 'main',
    parent = 'parent',
    child = 'child'
}

export enum DataTableResourceProfileAction {
    createChild = 'createChild',
    viewChild = 'viewChild',
    updateChild = 'updateChild',
    deleteChild = 'deleteChild'
}