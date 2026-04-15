import { GenericRequest, GenericResponse } from '..';
import { ChartConfig, DataChart, TypeChart } from '../../ui-components';

export interface AnalyticsGoalControllerInterface {
    createGoal(data?: CreateUpdateGoalRequest): Promise<GenericResponse>;
    getAllGoals(data?: GoalRequest): Promise<GoalResponse>;
    getGoalById(data?: GoalDetailRequest): Promise<GoalDetailResponse>;
    updateGoal(data?: CreateUpdateGoalRequest): Promise<GenericResponse>;
    deleteGoal(data?: DeleteGoalRequest): Promise<GenericResponse>;
    getGoalClients(): Promise<GoalClientsResponse>;

    getGoalSetting(data: GoalSettingRequest): Promise<GoalSettingResponse>;
    createUpdateGoalSetting(data: CreateUpdateGoalSettingRequest): Promise<GenericResponse>;

    getAllGoalDetails(data: GoalRecurrenceRequest): Promise<GoalRecurrenceResponse>;
    getGoalDetailById(data: GoalRecurrenceDetailRequest): Promise<GoalRecurrenceDetailResponse>;
    updateGoalDetail(data: CreateUpdateGoalRecurrenceRequest): Promise<GenericResponse>;
    markFavoriteGoal(data: MarkFavoriteGoalRequest): Promise<GenericResponse>;
    getStatisticsGoalFavorites(data: StatisticsGoalFavoritesRequest): Promise<StatisticsGoalFavoritesResponse>;
    generateGoalReport(data: GenerateGoalReportRequest): Promise<GenericResponse>;
}

export interface AnalyticsGoalInterface {
    createGoal(data?: CreateUpdateGoalRequest, signal?: AbortSignal): Promise<GenericResponse>;
    getAllGoals(data?: GoalRequest, signal?: AbortSignal): Promise<GoalResponse>;
    getGoalById(data?: GoalDetailRequest, signal?: AbortSignal): Promise<GoalDetailResponse>;
    updateGoal(data?: CreateUpdateGoalRequest, signal?: AbortSignal): Promise<GenericResponse>;
    deleteGoal(data?: DeleteGoalRequest, signal?: AbortSignal): Promise<GenericResponse>;
    getGoalClients(signal?: AbortSignal): Promise<GoalClientsResponse>;

    getGoalSetting(data: GoalSettingRequest, signal?: AbortSignal): Promise<GoalSettingResponse>;
    createUpdateGoalSetting(data: CreateUpdateGoalSettingRequest, signal?: AbortSignal): Promise<GenericResponse>;

    getAllGoalDetails(data: GoalRecurrenceRequest, signal?: AbortSignal): Promise<GoalRecurrenceResponse>;
    getGoalDetailById(data: GoalRecurrenceDetailRequest, signal?: AbortSignal): Promise<GoalRecurrenceDetailResponse>;
    updateGoalDetail(data: CreateUpdateGoalRecurrenceRequest, signal?: AbortSignal): Promise<GenericResponse>;
    markFavoriteGoal(data: MarkFavoriteGoalRequest, signal?: AbortSignal): Promise<GenericResponse>;
    getStatisticsGoalFavorites(
        data: StatisticsGoalFavoritesRequest,
        signal?: AbortSignal
    ): Promise<StatisticsGoalFavoritesResponse>;
    generateGoalReport(data: GenerateGoalReportRequest, signal?: AbortSignal): Promise<GenericResponse>;
}

export interface GoalBase {
    idGoalHeader?: string;
    idParent?: string;
    idExternalEnterprise?: string;
}

export interface GoalData extends GoalBase {
    idLocations?: string;
    idProviderGroups?: string;
    idGoalType?: string;
    goalType?: string;
    location?: string;
    providerGroup?: string;
    selectedDate?: string;
    target?: string;
    clientName?: string;
    locationName?: string;
    providerGroupName?: string;
    idGoalFrequencyType?: string;
    goalFrequencyType?: string;
    idUser?: string | string[];
    isCustom?: boolean;
    hasSetting?: boolean;
    hasChildren?: boolean;
    idGoalHeader?: string;
    favorite?: string;
    name?: string;
    amountDetails?: string;
    endDateDetails?: string;
    startDateDetails?: string;
    goalTypeAbbreviation?: string;
    index?: number;
    idsProviderGroup?: string;
    idsLocation?: string;
    users?: string;
}
export interface GoalDetailData extends GoalData {}
export interface GoalResponse extends GenericResponse {
    data?: GoalData[];
}
export interface GoalRequest extends GenericRequest {
    idParent?: string;
}
export interface CreateGoalRequest extends GoalDetailData, GoalBase {}
export interface UpdateGoalRequest extends CreateGoalRequest {}
export interface CreateUpdateGoalRequest extends UpdateGoalRequest {}
export interface DeleteGoalRequest extends GoalBase {}
export interface GoalDetailResponse extends GenericResponse {
    data?: GoalDetailData;
}
export interface GoalDetailRequest extends GoalBase {}
export interface GoalClientsData {
    idExternalEnterprise?: string;
    name?: string;
}
export interface GoalClientsResponse extends GenericResponse {
    data?: GoalClientsData;
}

export interface GoalSettingData {
    idGoalSetting?: string;
    recurrence?: string;
    recurEvery?: number;
    daysOfWeek?: any[] | string;
    startDate?: string;
    endDate?: string;
    endAfterOccurrences?: number;
    totalAmount?: number;
}
export interface GoalSettingDetailData extends GoalSettingData {}
export interface GoalSettingRequest extends GoalBase {}
export interface CreateGoalSettingRequest extends GoalSettingDetailData {
    idGoalHeader?: string;
    goalTypeAbbreviation?: string;
}
export interface UpdateGoalSettingRequest extends CreateGoalSettingRequest {}
export interface CreateUpdateGoalSettingRequest extends UpdateGoalSettingRequest {}
export interface DeleteGoalSettingRequest extends GoalBase {}
export interface GoalSettingResponse extends GenericResponse {
    data?: GoalSettingDetailData;
}

export interface GoalRecurrenceData extends GoalBase {
    amount?: number;
    date?: string;
}
export interface GoalRecurrenceDetailData extends GoalRecurrenceData {}
export interface GoalRecurrenceResponse extends GenericResponse {
    data?: GoalRecurrenceData[];
}
export interface GoalRecurrenceRequest extends GenericRequest {}
export interface CreateGoalRecurrenceRequest extends GoalRecurrenceDetailData {}
export interface UpdateGoalRecurrenceRequest extends CreateGoalRecurrenceRequest {}
export interface CreateUpdateGoalRecurrenceRequest extends UpdateGoalRecurrenceRequest {}
export interface DeleteGoalRecurrenceRequest extends GoalBase {}
export interface GoalRecurrenceDetailResponse extends GenericResponse {
    data?: GoalRecurrenceDetailData;
}
export interface GoalRecurrenceDetailRequest extends GoalBase {
    idRecurrence?: string;
}

export interface MarkFavoriteGoalRequest {
    idGoalHeader?: string;
    favorite?: boolean;
    chartType?: string;
}

export interface StatisticsGoalFavoritesRequest {
    idExternalEnterprise?: string;
}

export interface GoalChartItemData {
    code: string;
    type: TypeChart;
    name: string;
    data: DataChart[];
    config: ChartConfig;
}

export interface StatisticsGoalFavoritesData {
    statistics?: GoalChartItemData[];
    favorites?: number;
}

export interface StatisticsGoalFavoritesResponse extends GenericResponse {
    data?: StatisticsGoalFavoritesData;
}

export interface GenerateGoalReportRequest {
    idExternalEnterprise?: string;
    idGoalHeader?: string;
    idNotification?: string;
}
