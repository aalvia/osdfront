import {
    AnalyticsGoalControllerInterface,
    AnalyticsGoalInterface,
    AnalyticsOrthodonticTreatmentControllerInterface,
    AnalyticsOrthodonticTreatmentInterface,
    AnalyticsOsCodeControllerInterface,
    AnalyticsOsCodeInterface,
    AnalyticsPayorControllerInterface,
    AnalyticsPayorInterface,
    AnalyticsHolidayControllerInterface,
    AnalyticsHolidayInterface,
    AnalyticsStandardCareControllerInterface,
    AnalyticsStandardCareInterface,
} from '.';

export interface AnalyticsControllerInterface
    extends
        AnalyticsGoalControllerInterface,
        AnalyticsOsCodeControllerInterface,
        AnalyticsOrthodonticTreatmentControllerInterface,
        AnalyticsHolidayControllerInterface,
        AnalyticsPayorControllerInterface,
        AnalyticsStandardCareControllerInterface {}

export interface AnalyticsInterface
    extends
        AnalyticsGoalInterface,
        AnalyticsOsCodeInterface,
        AnalyticsOrthodonticTreatmentInterface,
        AnalyticsHolidayInterface,
        AnalyticsPayorInterface,
        AnalyticsStandardCareInterface {}
