export enum GroupAction {
    Manage = 'manage',
    Edit = 'edit',
    Ungroup = 'ungroup',
    Add = 'add',
}

export enum ManagementField {
    Id = 'idProvider',
    IdGroup = 'idProviderGroup',
    IdUser = 'idUser',
    FirstName = 'firstName',
    LastName = 'lastName',
    FullName = 'fullName',
    Group = 'groupName',
    Type = 'osType',
    Specialty = 'osSpecialty',
    Reference = 'payrollReferenceId',
    Notes = 'notes',
    PmsType = 'pmsType',
    PmsStatus = 'pmsStatus',
    UpdatedAt = 'lastUpdate',
    SelectedItems = 'providersOfGroup',
    Contracts = 'contracts',
    SelectedGroup = 'selectedGroup',
}
