const MainPage = {
    portal: '/portal',
};

const PortalPage = {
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
};

export const NavigationPage = {
    providers: `${MainPage.portal}${PortalPage.providers.root}`,
    providersManagement: `${MainPage.portal}${PortalPage.providers.root}${PortalPage.providers.management.root}`,
    providersCompensation: `${MainPage.portal}${PortalPage.providers.root}${PortalPage.providers.compensation.root}`,
    providersCycle: `${MainPage.portal}${PortalPage.providers.root}${PortalPage.providers.compensation.root}${PortalPage.providers.compensation.cycle.root}`,
    providersCycleSection: `${MainPage.portal}${PortalPage.providers.root}${PortalPage.providers.compensation.root}${PortalPage.providers.compensation.cycle.root}${PortalPage.providers.compensation.cycle.section}`,
};
