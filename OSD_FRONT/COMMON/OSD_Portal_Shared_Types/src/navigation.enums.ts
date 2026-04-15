const MainPage = {
    root: '/',
    accessDenied: 'access-denied',
    signIn: '/sign-in',
    register: '/register',
    forgotPassword: '/forgot-password',
    resetPassword: '/reset-password',
    authenticationFactor: '/authentication-factor',
    authenticationResponse: '/authentication-response',
    requestDemo: '/requestDemo',
    portal: '/portal',
    callback: '/callback',
};

const PortalPage = {
    changePassword: {
        root: '/change-password',
    },
    logout: {
        root: '/logout',
    },
    administration: {
        root: '/administration',
        dashboard: {
            root: '/dashboard',
        },
        clients: {
            root: '/clients',
        },
        locations: {
            root: '/locations',
            connections: {
                root: '/connections',
                section: '/:section',
            },
        },
        weeklyFlash: {
            root: '/weekly-flash',
        },
        users: {
            root: '/users',
        },
        reports: {
            root: '/reports',
            create: '/create',
            update: '/update',
            view: '/view',
        },
        profiles: {
            root: '/profiles',
            create: '/create',
            update: '/update',
            view: '/view',
        },
        systemSetup: {
            root: '/system-setup',
            settings: '/settings',
            endpoints: '/endpoints',
            parameters: '/parameters',
            resourcesBI: '/resources_bi',
            resourcesProfile: '/resources_profile',
            modules: '/modules',
            versionManager: '/version-manager',
        },
        paymentManagement: {
            root: '/payment-management',
        },
        integrations: {
            root: '/integrations',
            config: '/create',
            management: '/management',
            provider: {
                root: '/providers',
            },
            connection: {
                root: '/connection',
                create: '/create',
                update: '/update',
                view: '/view',
            },
        },
        analytics: {
            root: '/analytics',
            goals: {
                root: '/goals-management',
            },
            standardCare: {
                root: '/standard-care',
            },
            payors: {
                root: '/payors',
            },
            orthodonticTreatment: {
                root: '/orthodontic-treatment',
            },
            osCodes: {
                root: '/os-code-management',
            },
        },
        clinicalManagement: {
            root: '/clinical-management',
            clinicalInstruments: {
                root: '/clinical-instruments',
            },
        },
    },
    dashboard: {
        root: '/dashboard',
        section: {
            root: '/:section',
            subsection: {
                root: '/:subsection',
            },
        },
        announcement: {
            // Añadir esta parte
            root: '/announcement',
        },
    },
    providers: {
        root: '/providers',
        management: {
            root: '/management',
        },
        compensation: {
            root: '/compensation',
            cycle: {
                root: '/cycle',
                section: '/:section',
            },
        },
    },
    accounting: {
        root: '/accounting',
        journal: {
            root: '/journal',
        },
        reports: {
            root: '/reports',
        },
        accountingMap: {
            root: '/accounting-map',
        },
    },
    reports: '/reports',
    cashManagement: '/cash-management',
    shardManager: {
        root: '/shard-manager',
        topology: {
            root: '/topology',
        },
        settings: {
            root: '/settings',
        },
        nodes: {
            root: '/nodes',
        },
    },
};

export const NavigationPage = {
    root: MainPage.root,
    accessDenied: MainPage.accessDenied,

    signIn: MainPage.signIn,
    register: MainPage.register,
    forgotPassword: MainPage.forgotPassword,
    resetPassword: MainPage.resetPassword,
    authenticationFactor: MainPage.authenticationFactor,
    authenticationResponse: MainPage.authenticationResponse,
    requestDemo: MainPage.requestDemo,
    callback: MainPage.callback,

    portal: MainPage.portal,
    changePassword: `${MainPage.portal}${PortalPage.changePassword.root}`,
    logout: `${MainPage.portal}${PortalPage.logout.root}`,

    dashboard: `${MainPage.portal}${PortalPage.dashboard.root}`,
    dashboardSection: `${MainPage.portal}${PortalPage.dashboard.root}${PortalPage.dashboard.section.root}`,
    dashboardSubsection: `${MainPage.portal}${PortalPage.dashboard.root}${PortalPage.dashboard.section.root}${PortalPage.dashboard.section.subsection.root}`,
    dashboardAnnouncement: `${MainPage.portal}${PortalPage.dashboard.root}${PortalPage.dashboard.announcement.root}`,

    admin: `${MainPage.portal}${PortalPage.administration.root}`,

    adminDashboard: `${MainPage.portal}${PortalPage.administration.root}${PortalPage.administration.dashboard.root}`,
    adminClients: `${MainPage.portal}${PortalPage.administration.root}${PortalPage.administration.clients.root}`,
    adminLocations: `${MainPage.portal}${PortalPage.administration.root}${PortalPage.administration.locations.root}`,
    adminWeeklyFlash: `${MainPage.portal}${PortalPage.administration.root}${PortalPage.administration.weeklyFlash.root}`,
    adminUsers: `${MainPage.portal}${PortalPage.administration.root}${PortalPage.administration.users.root}`,

    adminReports: `${MainPage.portal}${PortalPage.administration.root}${PortalPage.administration.reports.root}`,
    adminReportsCreate: `${MainPage.portal}${PortalPage.administration.root}${PortalPage.administration.reports.root}${PortalPage.administration.reports.create}`,
    adminReportsUpdate: `${MainPage.portal}${PortalPage.administration.root}${PortalPage.administration.reports.root}${PortalPage.administration.reports.update}`,
    adminReportsView: `${MainPage.portal}${PortalPage.administration.root}${PortalPage.administration.reports.root}${PortalPage.administration.reports.view}`,

    adminProfiles: `${MainPage.portal}${PortalPage.administration.root}${PortalPage.administration.profiles.root}`,
    adminProfilesCreate: `${MainPage.portal}${PortalPage.administration.root}${PortalPage.administration.profiles.root}${PortalPage.administration.profiles.create}`,
    adminProfilesUpdate: `${MainPage.portal}${PortalPage.administration.root}${PortalPage.administration.profiles.root}${PortalPage.administration.profiles.update}`,
    adminProfileView: `${MainPage.portal}${PortalPage.administration.root}${PortalPage.administration.profiles.root}${PortalPage.administration.profiles.view}`,

    adminConnections: `${MainPage.portal}${PortalPage.administration.root}${PortalPage.administration.locations.root}${PortalPage.administration.locations.connections.root}`,
    adminConnectionsSection: `${MainPage.portal}${PortalPage.administration.root}${PortalPage.administration.locations.root}${PortalPage.administration.locations.connections.root}${PortalPage.administration.locations.connections.section}`,

    adminSystemSetup: `${MainPage.portal}${PortalPage.administration.root}${PortalPage.administration.systemSetup.root}`,
    adminSystemSetupSettings: `${MainPage.portal}${PortalPage.administration.root}${PortalPage.administration.systemSetup.root}${PortalPage.administration.systemSetup.settings}`,
    adminSystemSetupEndpoints: `${MainPage.portal}${PortalPage.administration.root}${PortalPage.administration.systemSetup.root}${PortalPage.administration.systemSetup.endpoints}`,
    adminSystemSetupParameters: `${MainPage.portal}${PortalPage.administration.root}${PortalPage.administration.systemSetup.root}${PortalPage.administration.systemSetup.parameters}`,
    adminSystemSetupResourcesBI: `${MainPage.portal}${PortalPage.administration.root}${PortalPage.administration.systemSetup.root}${PortalPage.administration.systemSetup.resourcesBI}`,
    adminSystemSetupResourcesProfile: `${MainPage.portal}${PortalPage.administration.root}${PortalPage.administration.systemSetup.root}${PortalPage.administration.systemSetup.resourcesProfile}`,
    adminSystemSetupVersionManager: `${MainPage.portal}${PortalPage.administration.root}${PortalPage.administration.systemSetup.root}${PortalPage.administration.systemSetup.versionManager}`,
    adminSystemSetupModules: `${MainPage.portal}${PortalPage.administration.root}${PortalPage.administration.systemSetup.root}${PortalPage.administration.systemSetup.modules}`,
    adminIntegrations: `${MainPage.portal}${PortalPage.administration.root}${PortalPage.administration.integrations.root}`,
    adminIntegrationConnection: `${MainPage.portal}${PortalPage.administration.root}${PortalPage.administration.integrations.root}${PortalPage.administration.integrations.connection.root}`,
    adminIntegrationConnectionManagement: `${MainPage.portal}${PortalPage.administration.root}${PortalPage.administration.integrations.root}${PortalPage.administration.integrations.connection.root}`,
    adminIntegrationConnectionCreate: `${MainPage.portal}${PortalPage.administration.root}${PortalPage.administration.integrations.root}${PortalPage.administration.integrations.connection.root}${PortalPage.administration.integrations.connection.create}`,
    adminIntegrationConnectionUpdate: `${MainPage.portal}${PortalPage.administration.root}${PortalPage.administration.integrations.root}${PortalPage.administration.integrations.connection.root}${PortalPage.administration.integrations.connection.update}`,
    adminIntegrationConnectionView: `${MainPage.portal}${PortalPage.administration.root}${PortalPage.administration.integrations.root}${PortalPage.administration.integrations.connection.root}${PortalPage.administration.integrations.connection.view}`,
    adminIntegrationManagement: `${MainPage.portal}${PortalPage.administration.root}${PortalPage.administration.integrations.root}${PortalPage.administration.integrations.management}`,
    adminIntegrationProvider: `${MainPage.portal}${PortalPage.administration.root}${PortalPage.administration.integrations.root}${PortalPage.administration.integrations.provider.root}`,

    providers: `${MainPage.portal}${PortalPage.providers.root}`,
    providersManagement: `${MainPage.portal}${PortalPage.providers.root}${PortalPage.providers.management.root}`,
    providersCompensation: `${MainPage.portal}${PortalPage.providers.root}${PortalPage.providers.compensation.root}`,
    providersCycle: `${MainPage.portal}${PortalPage.providers.root}${PortalPage.providers.compensation.root}${PortalPage.providers.compensation.cycle.root}`,
    providersCycleSection: `${MainPage.portal}${PortalPage.providers.root}${PortalPage.providers.compensation.root}${PortalPage.providers.compensation.cycle.root}${PortalPage.providers.compensation.cycle.section}`,

    paymentManagement: `${MainPage.portal}${PortalPage.administration.root}${PortalPage.administration.paymentManagement.root}`,

    /// reports: `${MainPage.portal}${PortalPage.reports}`,

    cashManagement: `${MainPage.portal}${PortalPage.cashManagement}`,

    accounting: `${MainPage.portal}${PortalPage.accounting.root}`,
    journal: `${MainPage.portal}${PortalPage.accounting.root}${PortalPage.accounting.journal.root}`,
    reports: `${MainPage.portal}${PortalPage.accounting.root}${PortalPage.accounting.reports.root}`,
    accountingMap: `${MainPage.portal}${PortalPage.accounting.root}${PortalPage.accounting.accountingMap.root}`,

    adminAnalytics: `${MainPage.portal}${PortalPage.administration.root}${PortalPage.administration.analytics.root}`,
    adminAnalyticsGoal: `${MainPage.portal}${PortalPage.administration.root}${PortalPage.administration.analytics.root}${PortalPage.administration.analytics.goals.root}`,
    adminAnalyticsStandardCare: `${MainPage.portal}${PortalPage.administration.root}${PortalPage.administration.analytics.root}${PortalPage.administration.analytics.standardCare.root}`,
    adminAnalyticsPayors: `${MainPage.portal}${PortalPage.administration.root}${PortalPage.administration.analytics.root}${PortalPage.administration.analytics.payors.root}`,
    adminAnalyticsOrthodonticTreatment: `${MainPage.portal}${PortalPage.administration.root}${PortalPage.administration.analytics.root}${PortalPage.administration.analytics.orthodonticTreatment.root}`,
    adminAnalyticsOsCode: `${MainPage.portal}${PortalPage.administration.root}${PortalPage.administration.analytics.root}${PortalPage.administration.analytics.osCodes.root}`,

    adminClinicalManagement: `${MainPage.portal}${PortalPage.administration.root}${PortalPage.administration.clinicalManagement.root}`,
    adminClinicalInstruments: `${MainPage.portal}${PortalPage.administration.root}${PortalPage.administration.clinicalManagement.root}${PortalPage.administration.clinicalManagement.clinicalInstruments.root}`,

    shardManager: `${MainPage.portal}${PortalPage.shardManager.root}`,
    shardTopology: `${MainPage.portal}${PortalPage.shardManager.root}${PortalPage.shardManager.topology.root}`,
    shardSettings: `${MainPage.portal}${PortalPage.shardManager.root}${PortalPage.shardManager.settings.root}`,
    shardNodes: `${MainPage.portal}${PortalPage.shardManager.root}${PortalPage.shardManager.nodes.root}`,
};
