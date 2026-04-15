export enum MutationContext {
    updateManagement = 'updateManagement',
    changeStatusManagement = 'changeStatusManagement',
    saveManagementsByGroup = 'saveManagementsByGroup',

    createContract = 'createContract',
    updateContract = 'updateContract',
    deleteContract = 'deleteContract',
    updateContractStatus = 'updateContractStatus',

    createCycle = 'createCycle',
    deleteCycle = 'deleteCycle',
    recalculateCycle = 'recalculateCycle',

    uploadDeductions = 'uploadDeductions',
    saveDeductions = 'saveDeductions',

    downloadCompensations = 'downloadCompensations',
    submitAllCompensations = 'submitAllCompensations',
    overwriteAllCompensations = 'overwriteAllCompensations',
    closeAllCompensations = 'closeAllCompensations',

    updateCompensation = 'updateCompensation',
    resubmitCompensation = 'resubmitCompensation',
    overwriteCompensation = 'overwriteCompensation',
    deleteCompensation = 'deleteCompensation',
    recalculateCompensation = 'recalculateCompensation',

    createUpdateUserConfig = 'createUpdateUserConfig',
}

export enum QueryContext {
    getUserConfigByType = 'getUserConfigByType',

    getAllManagements = 'getAllManagements',
    getManagementById = 'getManagementById',
    getTypesForClient = 'getTypesForClient',
    getGroupsByClient = 'getGroupsByClient',
    getUsersByGroup = 'getUsersByGroup',
    getAllContracts = 'getAllContracts',
    getContractById = 'getContractById',

    getAllCycles = 'getAllCycles',
    getCycleById = 'getCycleById',
    getGroupTypeCycle = 'getGroupTypeCycle',
    getProviderGroupsForCycleCreation = 'getProviderGroupsForCycleCreation',
    getAllCompensations = 'getAllCompensations',
    getCompensationById = 'getCompensationById',
    getCompensationDetailsHeaders = 'getCompensationDetailsHeaders',
    getCompensationDetails = 'getCompensationDetails',
    getAllDeductions = 'getAllDeductions',
    getAllLocationsByClient = 'getAllLocationsByClient',
    getEstimatedDeductionDetails = 'getEstimatedDeductionDetails',
}
