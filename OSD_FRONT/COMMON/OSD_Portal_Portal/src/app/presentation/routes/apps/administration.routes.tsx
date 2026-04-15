import React from 'react';
import { RouteObject } from 'react-router-dom';
import { AccessType, AdminNamePage, AnalyticsNamePage, NavigationPage, PermissionType } from 'shared-types';
import { MainMenuPage, ProtectedPortalComponent, RemoteComponent } from 'ui-components';
import { getRemoteModule } from './config';

export const adminRoutes: RouteObject[] = [
    {
        path: NavigationPage.admin,
        element: (
            <ProtectedPortalComponent guard={PermissionType.resource}>
                <MainMenuPage />
            </ProtectedPortalComponent>
        ),
    },
    {
        path: NavigationPage.adminDashboard,
        element: (
            <ProtectedPortalComponent guard={PermissionType.resource}>
                <RemoteComponent {...getRemoteModule(AdminNamePage.dashboard)} />
            </ProtectedPortalComponent>
        ),
    },
    {
        path: NavigationPage.adminClients,
        element: (
            <ProtectedPortalComponent guard={PermissionType.resource}>
                <RemoteComponent {...getRemoteModule(AdminNamePage.clients)} />
            </ProtectedPortalComponent>
        ),
    },
    {
        path: NavigationPage.adminLocations,
        element: (
            <ProtectedPortalComponent guard={PermissionType.resource}>
                <RemoteComponent {...getRemoteModule(AdminNamePage.locations)} />
            </ProtectedPortalComponent>
        ),
    },
    {
        path: NavigationPage.adminUsers,
        element: (
            <ProtectedPortalComponent guard={PermissionType.resource}>
                <RemoteComponent {...getRemoteModule(AdminNamePage.users)} />
            </ProtectedPortalComponent>
        ),
    },
    {
        path: NavigationPage.adminReports,
        element: (
            <ProtectedPortalComponent guard={PermissionType.resource}>
                <RemoteComponent {...getRemoteModule(AdminNamePage.reports)} />
            </ProtectedPortalComponent>
        ),
    },
    {
        path: NavigationPage.adminReportsCreate,
        element: (
            <ProtectedPortalComponent guard={PermissionType.resource} accessType={AccessType.create}>
                <RemoteComponent {...getRemoteModule(AdminNamePage.createReport)} />
            </ProtectedPortalComponent>
        ),
    },
    {
        path: NavigationPage.adminReportsUpdate,
        element: (
            <ProtectedPortalComponent guard={PermissionType.resource} accessType={AccessType.edit}>
                <RemoteComponent {...getRemoteModule(AdminNamePage.updateReport)} />
            </ProtectedPortalComponent>
        ),
    },
    {
        path: NavigationPage.adminReportsView,
        element: (
            <ProtectedPortalComponent guard={PermissionType.resource}>
                <RemoteComponent {...getRemoteModule(AdminNamePage.viewReport)} />
            </ProtectedPortalComponent>
        ),
    },
    {
        path: NavigationPage.adminProfiles,
        element: (
            <ProtectedPortalComponent guard={PermissionType.resource}>
                <RemoteComponent {...getRemoteModule(AdminNamePage.profiles)} />
            </ProtectedPortalComponent>
        ),
    },
    {
        path: NavigationPage.adminProfilesCreate,
        element: (
            <ProtectedPortalComponent guard={PermissionType.resource} accessType={AccessType.create}>
                <RemoteComponent {...getRemoteModule(AdminNamePage.createProfile)} />
            </ProtectedPortalComponent>
        ),
    },
    {
        path: NavigationPage.adminProfilesUpdate,
        element: (
            <ProtectedPortalComponent guard={PermissionType.resource} accessType={AccessType.edit}>
                <RemoteComponent {...getRemoteModule(AdminNamePage.updateProfile)} />
            </ProtectedPortalComponent>
        ),
    },
    {
        path: NavigationPage.adminProfileView,
        element: (
            <ProtectedPortalComponent guard={PermissionType.resource}>
                <RemoteComponent {...getRemoteModule(AdminNamePage.viewProfile)} />
            </ProtectedPortalComponent>
        ),
    },
    {
        path: NavigationPage.adminSystemSetup,
        element: (
            <ProtectedPortalComponent guard={PermissionType.resource}>
                <RemoteComponent {...getRemoteModule(AdminNamePage.systemSetup)} />
            </ProtectedPortalComponent>
        ),
    },
    {
        path: NavigationPage.adminSystemSetupSettings,
        element: (
            <ProtectedPortalComponent guard={PermissionType.resource}>
                <RemoteComponent {...getRemoteModule(AdminNamePage.systemSetupSetting)} />
            </ProtectedPortalComponent>
        ),
    },
    {
        path: NavigationPage.adminSystemSetupEndpoints,
        element: (
            <ProtectedPortalComponent guard={PermissionType.resource}>
                <RemoteComponent {...getRemoteModule(AdminNamePage.systemSetupEndpoint)} />
            </ProtectedPortalComponent>
        ),
    },
    {
        path: NavigationPage.adminSystemSetupParameters,
        element: (
            <ProtectedPortalComponent guard={PermissionType.resource}>
                <RemoteComponent {...getRemoteModule(AdminNamePage.systemSetupParameter)} />
            </ProtectedPortalComponent>
        ),
    },
    {
        path: NavigationPage.adminSystemSetupModules,
        element: (
            <ProtectedPortalComponent guard={PermissionType.resource}>
                <RemoteComponent {...getRemoteModule(AdminNamePage.systemSetupModule)} />
            </ProtectedPortalComponent>
        ),
    },
    {
        path: NavigationPage.adminSystemSetupResourcesBI,
        element: (
            <ProtectedPortalComponent guard={PermissionType.resource}>
                <RemoteComponent {...getRemoteModule(AdminNamePage.systemSetupResourceBi)} />
            </ProtectedPortalComponent>
        ),
    },
    {
        path: NavigationPage.adminSystemSetupResourcesProfile,
        element: (
            <ProtectedPortalComponent guard={PermissionType.resource}>
                <RemoteComponent {...getRemoteModule(AdminNamePage.systemSetupResourceProfile)} />
            </ProtectedPortalComponent>
        ),
    },
    {
        path: NavigationPage.adminSystemSetupVersionManager,
        element: (
            <ProtectedPortalComponent guard={PermissionType.resource}>
                <RemoteComponent {...getRemoteModule(AdminNamePage.systemSetupVersionManager)} />
            </ProtectedPortalComponent>
        ),
    },
    {
        path: NavigationPage.adminConnections,
        element: (
            <ProtectedPortalComponent guard={PermissionType.resource}>
                <RemoteComponent {...getRemoteModule(AdminNamePage.connections)} />
            </ProtectedPortalComponent>
        ),
    },
    {
        path: NavigationPage.adminConnectionsSection,
        element: (
            <ProtectedPortalComponent guard={PermissionType.resource}>
                <RemoteComponent {...getRemoteModule(AdminNamePage.connectionsSection)} />
            </ProtectedPortalComponent>
        ),
    },
    {
        path: NavigationPage.paymentManagement,
        element: (
            <ProtectedPortalComponent guard={PermissionType.resource}>
                <RemoteComponent {...getRemoteModule(AdminNamePage.payment)} />
            </ProtectedPortalComponent>
        ),
    },
    {
        path: NavigationPage.adminIntegrations,
        element: (
            <ProtectedPortalComponent guard={PermissionType.resource}>
                <MainMenuPage />
            </ProtectedPortalComponent>
        ),
    },
    {
        path: NavigationPage.adminIntegrationProvider,
        element: (
            <ProtectedPortalComponent guard={PermissionType.resource}>
                <RemoteComponent {...getRemoteModule(AdminNamePage.integrations)} />
            </ProtectedPortalComponent>
        ),
    },
    {
        path: NavigationPage.adminIntegrationConnectionCreate,
        element: (
            <ProtectedPortalComponent guard={PermissionType.resource} accessType={AccessType.create}>
                <RemoteComponent {...getRemoteModule(AdminNamePage.createIntegration)} />
            </ProtectedPortalComponent>
        ),
    },
    {
        path: NavigationPage.adminIntegrationConnectionUpdate,
        element: (
            <ProtectedPortalComponent guard={PermissionType.resource} accessType={AccessType.edit}>
                <RemoteComponent {...getRemoteModule(AdminNamePage.updateIntegration)} />
            </ProtectedPortalComponent>
        ),
    },
    {
        path: NavigationPage.adminIntegrationConnection,
        element: (
            <ProtectedPortalComponent guard={PermissionType.resource}>
                <RemoteComponent {...getRemoteModule(AdminNamePage.integrationConnection)} />
            </ProtectedPortalComponent>
        ),
    },
    {
        path: NavigationPage.adminIntegrationManagement,
        element: (
            <ProtectedPortalComponent guard={PermissionType.resource}>
                <RemoteComponent {...getRemoteModule(AdminNamePage.integrationProvider)} />
            </ProtectedPortalComponent>
        ),
    },
    {
        path: NavigationPage.adminAnalytics,
        element: (
            <ProtectedPortalComponent guard={PermissionType.resource}>
                <MainMenuPage />
            </ProtectedPortalComponent>
        ),
    },
    {
        path: NavigationPage.adminAnalyticsGoal,
        element: (
            <ProtectedPortalComponent guard={PermissionType.resource} accessType={AccessType.create}>
                <RemoteComponent {...getRemoteModule(AnalyticsNamePage.goal)} />
            </ProtectedPortalComponent>
        ),
    },
    {
        path: NavigationPage.adminClinicalManagement,
        element: (
            <ProtectedPortalComponent guard={PermissionType.resource}>
                <MainMenuPage />
            </ProtectedPortalComponent>
        ),
    },
    {
        path: NavigationPage.adminClinicalInstruments,
        element: (
            <ProtectedPortalComponent guard={PermissionType.resource}>
                <RemoteComponent {...getRemoteModule(AdminNamePage.clinicalInstrument)} />
            </ProtectedPortalComponent>
        ),
    },
    {
        path: NavigationPage.adminAnalyticsPayors,
        element: (
            <ProtectedPortalComponent guard={PermissionType.resource} accessType={AccessType.create}>
                <RemoteComponent {...getRemoteModule(AnalyticsNamePage.payors)} />
            </ProtectedPortalComponent>
        ),
    },
    {
        path: NavigationPage.adminAnalyticsOrthodonticTreatment,
        element: (
            <ProtectedPortalComponent guard={PermissionType.resource} accessType={AccessType.create}>
                <RemoteComponent {...getRemoteModule(AnalyticsNamePage.orthodonticTreatment)} />
            </ProtectedPortalComponent>
        ),
    },
    {
        path: NavigationPage.adminAnalyticsOsCode,
        element: (
            <ProtectedPortalComponent guard={PermissionType.resource} accessType={AccessType.create}>
                <RemoteComponent {...getRemoteModule(AnalyticsNamePage.osCode)} />
            </ProtectedPortalComponent>
        ),
    },
    {
        path: NavigationPage.adminAnalyticsStandardCare,
        element: (
            <ProtectedPortalComponent guard={PermissionType.resource} accessType={AccessType.create}>
                <RemoteComponent {...getRemoteModule(AnalyticsNamePage.standardCare)} />
            </ProtectedPortalComponent>
        ),
    },
];
