import {
    CatalogConnectionIntegrationControllerContext
} from "./catalog-connection-integration.enum";

export const CatalogConnectionControllerContext = {
    ...CatalogConnectionIntegrationControllerContext,
} as const;

export type CatalogConnectionControllerContext = typeof CatalogConnectionIntegrationControllerContext