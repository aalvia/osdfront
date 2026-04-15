import {
    CatalogAnalyticsGoalManagementControllerContext
} from "./catalog-analytics-goal-management.enum";
import {
    CatalogAnalyticsOrthodonticTreatmentManagementControllerContext
} from "./catalog-analytics-orthodontic-treatment-management.enum";

export const CatalogAnalyticsControllerContext = {
    ...CatalogAnalyticsOrthodonticTreatmentManagementControllerContext,
    ...CatalogAnalyticsGoalManagementControllerContext,
} as const;

export type CatalogAnalyticsControllerContext = typeof
    CatalogAnalyticsOrthodonticTreatmentManagementControllerContext |
    CatalogAnalyticsGoalManagementControllerContext