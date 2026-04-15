export enum MutationContext {
    generateAccessToken = 'generateAccessToken',
    forgetPassword = 'forgetPassword',
    changePassword = 'changePassword',
    resetPassword = 'resetPassword',
    login = 'login',
    logout = 'logout',
    validateMFA = 'validateMFA',

    createUser = 'createUser',
    updateUser = 'updateUser',
    inactiveUser = 'inactiveUser',

    createClient = 'createClient',
    updateClient = 'updateClient',
    inactiveClient = 'inactiveClient',

    createProfile = 'createProfile',
    updateProfile = 'updateProfile',
    inactiveProfile = 'inactiveProfile',

    createReport = 'createReport',
    updateReport = 'updateReport',
    inactiveReport = 'inactiveReport',

    createLocation = 'createLocation',
    updateLocation = 'updateLocation',
    inactiveLocation = 'inactiveLocation',

    acceptLDPD = 'acceptLDPD',
    powerbiApiConsumer = 'powerbiApiConsumer',

    createMasterCatalog = 'createMasterCatalog',
    updateMasterCatalog = 'updateMasterCatalog',
    inactiveMasterCatalog = 'inactiveMasterCatalog',
    inactiveDetailCatalog = 'inactiveDetailCatalog',

    createSettings = 'createSettings',

    truncateAuthorizations = 'truncateAuthorizations',
    truncateAuditlogs = 'truncateAuditlogs',
    updateUserAesKey = 'updateUserAesKey',
    updateRSAKeys = 'updateRSAKeys',
    createMFACode = 'createMFACode',

    createServerEndpoint = 'createServerEndpoint',
    updateServerEndpoint = 'updateServerEndpoint',
    deleteServerEndpoint = 'deleteServerEndpoint',
    apiServerEndpoint = 'apiServerEndpoint',

    createProviderLocation = 'createProviderLocation',
    updateProviderLocation = 'updateProviderLocation',
    deleteProviderLocation = 'deleteProviderLocation',

    apiProviderLocation = 'apiProviderLocation',
    createUpdateConnectionDetail = 'createUpdateConnectionDetail',

    generatePayment = 'generatePayment',
    createCustomer = 'createCustomer',
    inactivePaymentMethod = 'inactivePaymentMethod',
    paySubscription = 'paySubscription',

    /* ----------------- Providers Modules ----------------- */
    updateManagement = 'updateManagement',
    changeStatusManagement = 'changeStatusManagement',
    saveManagementsByGroup = 'saveManagementsByGroup',

    createContract = 'createContract',
    updateContract = 'updateContract',
    deleteContract = 'deleteContract',
    updateContractStatus = 'updateContractStatus',

    createCycle = 'createCycle',

    uploadDeductions = 'uploadDeductions',
    saveDeductions = 'saveDeductions',
    submitAllCompensations = 'submitAllCompensations',
    closeAllCompensations = 'closeAllCompensations',

    updateCompensation = 'updateCompensation',
    resubmitCompensation = 'resubmitCompensation',
    overwriteCompensation = 'overwriteCompensation',

    createUpdateUserConfig = 'createUpdateUserConfig',
    /* ----------------------------------------------------- */

    insertJournal = 'insertJournal',
    updateJournal = 'updateJournal',
    deleteJournal = 'deleteJournal',
    insertJournalDetail = 'insertJournalDetail',
    insertVendor = 'insertVendor',

    createJournalSetting = 'createJournalSetting',
    updateJournalSetting = 'updateJournalSetting',

    createJournalBook = 'createJournalBook',
    updateJournalBook = 'updateJournalBook',
    deleteJournalBook = 'deleteJournalBook',

    insertReportResource = 'insertReportResource',
    updateReportResource = 'updateReportResource',
    deleteReportResource = 'deleteReportResource',
    deleteReports = 'deleteReports',

    createReportTemplate = 'createReportTemplate',
    updateReportTemplate = 'updateReportTemplate',
    deleteReportTemplate = 'deleteReportTemplate',
    downloadReportTemplate = 'downloadReportTemplate',

    insertModule = 'insertModule',
    updateModule = 'updateModule',
    deleteModule = 'deleteModule',

    deleteUserAccount = 'deleteUserAccount',
    createUpdateMfa = 'createUpdateMfa',
    createUpdateAdvertisements = 'createUpdateAdvertisements',
    updateCustomerSetting = 'updateCustomerSetting',
    configProviderIntegration = 'configProviderIntegration',

    insertRate = 'insertRate',
    deleteRate = 'deleteRate',
    editRate = 'editRate',

    insertPaymentSettingCustomer = 'insertPaymentSettingCustomer',
    updatePaymentSettingCustomer = 'updatePaymentSettingCustomer',

    openIdLogin = 'openIdLogin',

    handleMaintenance = 'handleMaintenance',
    updateMaintenance = 'updateMaintenance',

    forcePasswordChange = 'forcePasswordChange',
    userBlockedChange = 'userBlockedChange',

    createGoal = 'createGoal',
    updateGoal = 'updateGoal',
    deleteGoal = 'deleteGoal',

    createStandardCare = 'createStandardCare',
    updateStandardCare = 'updateStandardCare',
    deleteStandardCare = 'deleteStandardCare',

    createUpdateGoalSetting = 'createUpdateGoalSetting',
    updateGoalDetail = 'updateGoalDetail',

    createOrthodonticTreatment = 'createOrthodonticTreatment',
    updateOrthodonticTreatment = 'updateOrthodonticTreatment',
    deleteOrthodonticTreatment = 'deleteOrthodonticTreatment',

    createPayor = 'createPayor',
    updatePayor = 'updatePayor',
    deletePayor = 'deletePayor',

    updateAccountMap = 'updateAccountMap',
    insertAccountMap = 'insertAccountMap',
    deleteAccountMap = 'deleteAccountMap',

    insertAndUpdateClinicalAttributes = 'insertAndUpdateClinicalAttributes',

    insertAccountNotMap = 'insertAccountNotMap',
    insertInitialAccountMap = 'insertInitialAccountMap',
    updateAccount = 'updateAccount',
    deleteAccount = 'deleteAccount',

    createOsCode = 'createOsCode',
    updateOsCode = 'updateOsCode',
    deleteOsCode = 'deleteOsCode',

    createConnectionClientUrl = 'createConnectionClientUrl',
    deleteConnectionClient = 'deleteConnectionClient',

    clearAllRedisCache = 'clearAllRedisCache',

    deleteProviderIntegration = 'deleteProviderIntegration',
    changeApiProviderIntegration = 'changeApiProviderIntegration',

    createConnectionProvider = 'createConnectionProvider',
    updateConnectionProvider = 'updateConnectionProvider',
    deleteConnectionProvider = 'deleteConnectionProvider',
    changeStatusConnectionProvider = 'changeStatusConnectionProvider',
    updateIntegrationProviderForm = 'updateIntegrationProviderForm',

    createOsCodeCategory = 'createOsCodeCategory',
    updateOsCodeCategory = 'updateOsCodeCategory',
    deleteOsCodeCategory = 'deleteOsCodeCategory',

    enableAllIntegrationProvider = 'enableAllIntegrationProvider',

    deleteProviderConnection = 'deleteProviderConnection',

    massiveImport = 'massiveImport',

    markFavoriteGoal = 'markFavoriteGoal',

    createHoliday = 'createHoliday',
    deleteHoliday = 'deleteHoliday',
    updateHoliday = 'updateHoliday',

    /** SHARD */
    setShardSettings = 'setShardSettings',

    insertDatabase = 'insertDatabase',
    updateDatabase = 'updateDatabase',
    deleteDatabaseById = 'deleteDatabaseById',

    insertShardNodes = 'insertShardNodes',
    /** SHARD */
    createVersion = 'createVersion',
    editVersion = 'editVersion',
    deleteVersion = 'deleteVersion',
}

export enum QueryContext {
    enterprisePolicies = 'enterprisePolicies',

    getAllUsers = 'getAllUsers',
    getAllUsersPage = 'getAllUsersPage',
    getUserById = 'getUserById',
    getUsersByClientId = 'getUsersByClientId',

    getAllClients = 'getAllClients',
    getAllActiveClients = 'getAllActiveClients',
    getAllActiveClientsForProviders = 'getAllActiveClientsForProviders',
    getClientById = 'getClientById',
    getClientsWithRelatedReport = 'getClientsWithRelatedReport',
    getAllClientsByUser = 'getAllClientsByUser',
    getClientsWithRelatedReportBI = 'getClientsWithRelatedReportBI',

    getAllProfiles = 'getAllProfiles',
    getProfileById = 'getProfileById',
    getAllProfilesByUser = 'getAllProfilesByUser',
    getAllProfilesMobileForUserCreation = 'getAllProfilesMobileForUserCreation',
    getProfileTypes = 'getProfileTypes',

    getAllReports = 'getAllReports',
    getReportById = 'getReportById',
    getReportByClient = 'getReportByClient',
    getAllReportsByUser = 'getAllReportsByUser',
    getReportsByClientBI = 'getReportsByClientBI',

    getAllLocations = 'getAllLocations',
    getLocationById = 'getLocationById',

    getAllProfileResources = 'getAllProfileResources',
    getAllReportResourcesByReport = 'getAllReportResourcesByReport',

    getAllReportsBi = 'getAllReportsBi',
    getReportResourcesByReportId = 'getReportResourcesByReportId',
    getReportBI = 'getReportBI',
    getReportBiEmbedData = 'getReportBiEmbedData',
    getReportResourcesEmbedData = 'getReportResourcesEmbedData',

    getAllModules = 'getAllModules',
    getAllChildrenByModule = 'getAllChildrenByModule',

    getAllWorkspaces = 'getAllWorkspaces',

    getAllMasterCatalog = 'getAllMasterCatalog',
    getDetailCatalogById = 'getDetailCatalogById',

    getAllSettings = 'getAllSettings',

    getDashboardCardData = 'getDashboardCardData',
    getAuditLog = 'getAuditLog',

    getCatalogData = 'getCatalogData',
    getIntegrationFormFields = 'getIntegrationFormFields',
    getCatalogDataByName = 'getCatalogDataByName',
    getCatalogDataItem = 'getCatalogDataItem',
    getCurrentAdvertising = 'getCurrentAdvertising',

    getAllServerEndpoints = 'getAllServerEndpoints',
    getServerEndpointById = 'getServerEndpointById',

    getProviderByConnType = 'getProviderByConnType',

    getAllProviderByLocation = 'getAllProviderByLocation',
    getProviderLocationById = 'getProviderLocationById',

    getConnectionDetailById = 'getConnectionDetailById',

    getAllSubscriptions = 'getAllSubscriptions',
    getAllPaymentMethods = 'getAllPaymentMethods',
    getStatusSubscription = 'getStatusSubscription',
    getAllInvoices = 'getAllInvoices',

    getClientsByPrefix = 'getClientsByPrefix',

    /* ----------------- Providers Modules ----------------- */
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
    getEstimatedDeductionDetails = 'getEstimatedDeductionDetails',
    /* ----------------------------------------------------- */

    getAllJournals = 'getAllJournals',
    getAllLocationsJournalFlow = 'getAllLocationsJournalFlow',
    getJournalById = 'getJournalById',
    getAllVendors = 'getAllVendors',
    getAllAccounts = 'getAllAccounts',
    generateDoc = 'generateDoc',

    getJournalSetting = 'getJournalSetting',

    getAllJournalBooks = 'getAllJournalBooks',
    getClientsJournalBook = 'getClientsJournalBook',

    getAllReportsTemplate = 'getAllReportsTemplate',
    getReportTemplateById = 'getReportTemplateById',
    getReportLocationFilter = 'getReportLocationFilter',
    getJournalsBookName = 'getJournalsBookName',
    generateReportFinancial = 'generateReportFinancial',

    getAllProviders = 'getAllProviders',
    getClientsWithJournal = 'getClientsWithJournal',
    getLocationsByClient = 'getLocationsByClient',
    getProviderIntegrations = 'getProviderIntegrations',
    getNewMarketingAbbreviation = 'getNewMarketingAbbreviation',
    getRatesByClient = 'getRatesByClient',
    getRatesForPayment = 'getRatesForPayment',

    getPendingValues = 'getPendingValues',
    getSubscriptionsByClient = 'getSubscriptionsByClient',
    getCatalogPayment = 'getCatalogPayment',
    getCustomerSetting = 'getCustomerSetting',

    getPaymentSettingCustomerById = 'getPaymentSettingCustomerById',
    getPaymentLocationsById = 'getPaymentLocationsById',

    getMaintenanceByIdLegacy = 'getMaintenanceByIdLegacy',

    getAllInputPhoneCode = 'getAllInputPhoneCode',

    getAllGoals = 'getAllGoals',
    getGoalById = 'getGoalById',
    getGoalClients = 'getGoalClients',

    getGoalSetting = 'getGoalSetting',
    getAllGoalDetails = 'getAllGoalDetails',
    getGoalDetailById = 'getGoalDetailById',

    getAllStandardCares = 'getAllStandardCares',
    getStandardCareById = 'getStandardCareById',
    getStandardCareTypes = 'getStandardCareTypes',
    getStandardCareClients = 'getStandardCareClients',

    getAllOrthodonticsTreatments = 'getAllOrthodonticsTreatments',
    getOrthodonticTreatmentById = 'getOrthodonticTreatmentById',
    getOrthodonticTreatmentClients = 'getOrthodonticTreatmentClients',

    getAllPayors = 'getAllPayors',
    getAllPayorsName = 'getAllPayorsName',
    getPayorById = 'getPayorById',
    getPayorClients = 'getPayorClients',

    getAllLocationsByClient = 'getAllLocationsByClient',

    refreshWebApp = 'refreshWebApp',

    getAllAccountsMap = 'getAllAccountsMap',
    getAccountMapById = 'getAccountMapById',
    getAllAccountsWithId = 'getAllAccountsWithId',
    getAccountsByClient = 'getAccountsByClient',
    getAccountNameByType = 'getAccountNameByType',

    getClinicalAttributeByLocationId = 'getClinicalAttributeByLocationId',

    getReportTemplateClients = 'getReportTemplateClients',

    getAllActiveAccounts = 'getAllActiveAccounts',
    getAllAccountsWithFilter = 'getAllAccountsWithFilter',

    getAllOsdPayorsTypes = 'getAllOsdPayorsTypes',

    getAllOsCodes = 'getAllOsCodes',
    getOsCodeById = 'getOsCodeById',
    getOsCodeClients = 'getOsCodeClients',

    getListConnection = 'getListConnection',
    getUrlConnection = 'getUrlConnection',
    getAllClientsWithConnections = 'getAllClientsWithConnections',

    getAllConnectionByIntegrations = 'getAllConnectionByIntegrations',

    getAllProviderIntegrations = 'getAllProviderIntegrations',

    getAllConnectionProviders = 'getAllConnectionProviders',
    getConnectionProviderById = 'getConnectionProviderById',
    getIntegrationProviderFormById = 'getIntegrationProviderFormById',
    getAllIntegrationProviderFields = 'getAllIntegrationProviderFields',

    getAllKpisStandards = 'getAllKpisStandards',
    getAllApiCodes = 'getAllApiCodes',
    getAllKpis = 'getAllKpis',

    regenerateAuthToken = 'regenerateAuthToken',

    getAllProfilesTemplates = 'getAllProfilesTemplates',

    listProviderConnections = 'listProviderConnections',
    getProviderEmbedApiDeck = 'getProviderEmbedApiDeck',
    getImportTemplate = 'getImportTemplate',

    executePipe = 'executePipe',
    getPipelineStatus = 'getPipelineStatus',

    getLegacies = 'getLegacies',

    getStatisticsGoalFavorites = 'getStatisticsGoalFavorites',
    generateGoalReport = 'generateGoalReport',

    getPredefinedHolidays = 'getPredefinedHolidays',
    getAllHolidays = 'getAllHolidays',
    getHolidayClients = 'getHolidayClients',
    hasHolidaysConfigured = 'hasHolidaysConfigured',

    getAllRlsByReport = 'getAllRlsByReport',

    getAllVersions = 'getAllVersions',
    /** SHARD */
    getShardSettings = 'getShardSettings',
    generateRandomAesKey = 'generateRandomAesKey',

    getAllDatabases = 'getAllDatabases',
    getDatabaseById = 'getDatabaseById',

    getAllShardNodes = 'getAllShardNodes',
    getListDatabases = 'getListDatabases',
    /** SHARD */
    getVersionById = 'getVersionById',
}
