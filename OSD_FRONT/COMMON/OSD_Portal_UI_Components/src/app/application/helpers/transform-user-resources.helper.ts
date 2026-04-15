import { CriteriaSortType, ElementIteration, NavigationPage, UserReport, UserResource } from 'shared-types';
import { sortListByCriteria } from './sort-by-criteria.helper';

const getIcon = (source: string) => {
    let iconSplit = source?.split?.('-');
    let icon = null;
    if (iconSplit?.[0]?.trim?.()?.length > 0 && iconSplit?.[1]?.trim?.()?.length > 0) {
        icon = {
            family: iconSplit[0],
            name: iconSplit[1],
        };
    }
    return icon;
};

export const transformResourceData = (profileResources: UserResource[] = [], reportResources: UserReport[] = []) => {
    const resourcesMap = new Map();
    const reportsMap = new Map();
    let dashboardModule = null;
    const excludedUrlPattern = /\/(create|update|view)$/;

    const excludePages = [
        NavigationPage.adminConnections,
        NavigationPage.providersCycle,
        NavigationPage.adminIntegrationConnectionManagement,
    ];

    profileResources.forEach((module) => {
        let newModule = null;
        if (
            module.url !== NavigationPage.portal &&
            !excludePages.some((item) => item === module.url) &&
            !excludedUrlPattern.test(module.url)
        ) {
            newModule = {
                code: module.idModule,
                name: module.menu !== '-' ? module.menu : module.moduleName,
                active: module.consult,
                extraData: {
                    order: module?.orderNo,
                    icon: getIcon(module?.icon),
                    iconImage: module?.asset,
                    url: module.url,
                    children: [],
                },
            };
            resourcesMap.set(module.idModule, newModule);
        }
        if (module.url === NavigationPage.dashboard) {
            dashboardModule = newModule;
        }
    });

    profileResources.forEach((module) => {
        if (module.idParent && module.idParent !== '00000000-0000-0000-0000-000000000000') {
            const parent = resourcesMap.get(module.idParent);
            const child = resourcesMap.get(module.idModule);
            if (parent && child) {
                parent.extraData.children.push(child);
            }
        }
    });

    reportResources.forEach((module) => {
        if (module.prefix === '-') {
            const reportModule = {
                code: module.idReport,
                name: module.moduleName,
                active: module.consult,
                extraData: {
                    icon: getIcon(module?.icon),
                    url: module.url,
                    reportName: module?.moduleName,
                    children: [],
                    order: module?.orderNo,
                },
            };
            reportsMap.set(module.moduleName, reportModule);
        }
    });

    reportResources.forEach((module) => {
        if (module.prefix !== '-') {
            const reportModule = {
                code: module.idReport,
                name: module.moduleName,
                active: module.consult,
                extraData: {
                    icon: getIcon(module?.icon),
                    url: module.url,
                    reportName: '',
                    children: [],
                },
            };
            const parent = reportsMap.get(module.prefix);
            if (parent) {
                parent.extraData.children.push(reportModule);
                reportModule.extraData.reportName = `${parent.name}-${reportModule.name}`;
            }
        }
    });

    if (dashboardModule) {
        reportsMap.forEach((parent) => {
            dashboardModule.extraData.children.push(parent);
        });
    }

    let resources = Array.from(resourcesMap.values()).filter(
        (module) =>
            !profileResources.some(
                (m) => m.idModule === module.code && m.idParent && m.idParent !== '00000000-0000-0000-0000-000000000000'
            )
    );
    resources = filterActiveItems(resources);
    return resources;
};

const filterActiveItems = (data: ElementIteration[]): ElementIteration[] => {
    const filterRecursively = (
        items: ElementIteration[],
        orderType: CriteriaSortType,
        keyExtractor: any
    ): ElementIteration[] => {
        items = sortListByCriteria(orderType, items, keyExtractor, false);
        return items
            .filter((item) => item.active)
            .map((item) => ({
                ...item,
                extraData: {
                    ...item.extraData,
                    children: filterRecursively(
                        item.extraData.children,
                        CriteriaSortType.number,
                        (i) => i?.extraData?.order
                    ),
                },
            }));
    };
    return filterRecursively(data, CriteriaSortType.number, (i) => i?.extraData?.order);
};

export const getElementsFromModule = <T>(
    moduleItems: T[],
    moduleItem: T,
    keyExtractor: (item: T) => T[] | undefined,
    idExtractor: (item: T) => any
): T[] | null => {
    if (!Array.isArray(moduleItems) || moduleItems.length === 0) return null;
    const target = moduleItems.find((m) => idExtractor(m) === idExtractor(moduleItem));
    if (!target) return null;
    return keyExtractor(target) ?? null;
};

export const findDeepestInArray = <T>(array: T[], keyExtractor: (item: T) => T[] | undefined): T | null => {
    if (!Array.isArray(array) || array.length === 0) return null;
    const firstItem = array[0];
    const children = keyExtractor(firstItem);
    if (!Array.isArray(children) || children.length === 0) {
        return firstItem;
    }
    return findDeepestInArray(children, keyExtractor);
};
