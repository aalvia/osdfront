import {
    ClientData,
    ClientResponse,
    ElementIteration,
    GoalChartItemData,
    HolidaysConfiguredData,
    HolidaysConfiguredResponse,
    StatisticsGoalFavoritesResponse,
} from '../../library-generic';
import { TypeLoading } from '../loading-data.enum';
import { LoadingDataActions } from '../loading-data.interface';
import { FormComponentPropsRef, IFormField } from '../ui';

export interface GoalManagementContextProps {
    statisticsGoalsFavorites: LoadingDataActions<StatisticsGoalFavoritesResponse, GoalChartItemData, Record<string, any>>;
    renderFilters: JSX.Element;
    formFilterRef: React.MutableRefObject<FormComponentPropsRef>;
    filtersRef: React.MutableRefObject<IFormField[]>;
    statusItems: ElementIteration<Record<string, any>>[];
    renderItemTemplate: any;
    clientsData: LoadingDataActions<ClientResponse, ClientData, Record<string, any>>;
    hasHolidays: LoadingDataActions<HolidaysConfiguredResponse, HolidaysConfiguredData, Record<string, any>>;
    onGetGoalClients: (enableLoading?: boolean, typeLoading?: TypeLoading) => Promise<void>;
    onGetStatisticsGoalFavorites: () => Promise<void>;
    onGetHasHolidaysConfigured: (idExternalEnterprise: string) => Promise<void>;
}
