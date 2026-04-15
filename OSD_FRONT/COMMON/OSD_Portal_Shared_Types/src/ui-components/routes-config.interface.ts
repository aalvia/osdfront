export const remoteName = {
    auth: 'authentication',
    services: 'services',
    admin: 'administration',
    dashboard: 'dashboard',
    providers: 'providers',
    journal: 'journal',
    reports: 'reports',
    analytics: 'analytics',
    shard: 'shard',
} as const;

export type RemoteNamePage = (typeof remoteName)[keyof typeof remoteName];

export const MenuNamePage = {
    menuAdmin: 'MainMenuPage_menuAdmin',
    menuAdminIntegrations: 'MainMenuPage_menuAdminIntegrations',
    menuAdminAnalytics: 'MainMenuPage_menuAdminAnalytics',
    menuAdminClinicalManagement: 'MainMenuPage_menuAdminClinicalManagement',
    menuJournalAccounting: 'MainMenuPage_menuJournalAccounting',
    menuAdminProviders: 'MainMenuPage_menuAdminProviders',
    menuSharedManager: 'MainMenuPage_menuSharedManager',
} as const;

export const AdminNamePage = {
    dashboard: 'DashboardPage',
    clients: 'ClientsPage',
    locations: 'LocationsPage',
    profiles: 'ProfilesManagementPage',
    users: 'UsersPage',
    reports: 'ReportsManagementPage',
    viewReport: 'ReportCreateUpdatePage_View',
    createReport: 'ReportCreateUpdatePage_Create',
    updateReport: 'ReportCreateUpdatePage_Update',
    viewProfile: 'ProfileCreateUpdatePage_View',
    createProfile: 'ProfileCreateUpdatePage_Create',
    updateProfile: 'ProfileCreateUpdatePage_Update',
    systemSetup: 'SystemSetupPage',
    systemSetupSetting: 'SystemSetupPage_Settings',
    systemSetupEndpoint: 'SystemSetupPage_Endpoint',
    systemSetupParameter: 'SystemSetupPage_Parameter',
    systemSetupModule: 'SystemSetupPage_Module',
    systemSetupResourceBi: 'SystemSetupPage_ResourceBi',
    systemSetupResourceProfile: 'SystemSetupPage_ResourceProfile',
    systemSetupVersionManager: 'SystemSetupPage_VersionManager',
    connections: 'ConnectionsPage',
    connectionsSection: 'ConnectionsPage_Section',
    payment: 'PaymentManagementPage',
    createIntegration: 'IntegrationCreateUpdatePage_Create',
    updateIntegration: 'IntegrationCreateUpdatePage_Update',
    integrationConnection: 'IntegrationConnectionPage',
    integrationProvider: 'IntegrationProviderManagementPage',
    integrations: 'IntegrationsPage',
    clinicalInstrument: 'ClinicalInstrumentsPage',
} as const;

export const AnalyticsNamePage = {
    goal: 'GoalManagementPage',
    orthodonticTreatment: 'OrthodonticTreatmentManagementPage',
    osCode: 'OsCodePage',
    payors: 'PayorManagementPage',
    standardCare: 'StandardCarePage',
} as const;

export const JournalNamePage = {
    journal: 'JournalPage',
    accountingMap: 'AccountingMapPage',
} as const;

export const ReportNamePage = {
    reports: 'ReportsPage',
} as const;

export const AuthNamePage = {
    signIn: 'SignInPage',
    forgotPassword: 'ForgotPasswordPage',
    resetPassword: 'ResetPasswordPage',
    authFactor: 'AuthenticationFactorPage',
    authResponse: 'AuthenticationResponsePage',
    changePassword: 'ChangePasswordPage',
    logout: 'LogoutPage',
} as const;

export const DashboardNamePage = {
    announcement: 'AnnouncementPage',
    powerBI: 'PowerBIPage',
    powerBISection: 'PowerBIPage_Section',
    powerBISubsection: 'PowerBIPage_Subsection',
} as const;

export const ProviderNamePage = {
    management: 'ManagementsPage',
    compensation: 'CyclesPage',
} as const;

export const ShardManagerNamePage = {
    shardTopology: 'ShardTopologyPage',
    shardSettings: 'ShardSettingsPage',
    shardNodes: 'ShardNodesPage',
} as const;
