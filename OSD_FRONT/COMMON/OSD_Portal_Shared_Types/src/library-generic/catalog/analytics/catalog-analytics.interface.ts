import {
    CatalogAnalyticsGoalManagementControllerInterface
} from "./catalog-analytics-goal-management.interface";
import {
    CatalogAnalyticsOrthodonticTreatmentManagementControllerInterface
} from "./catalog-analytics-orthodontic-treatment-management.interface";

export interface CatalogAnalyticsControllerInterface extends
    CatalogAnalyticsGoalManagementControllerInterface,
    CatalogAnalyticsOrthodonticTreatmentManagementControllerInterface { }