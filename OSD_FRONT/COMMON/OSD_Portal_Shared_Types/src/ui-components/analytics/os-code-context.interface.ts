import { ApiCodesData, ApiCodesResponse, CatalogData, CatalogDataResponse, ClientData, ClientResponse, KpiStandardData, KpiStandardResponse } from "../../library-generic";
import { TypeLoading } from "../loading-data.enum";
import { LoadingDataActions } from "../loading-data.interface";
import { FormComponentPropsRef, IFormField } from "../ui";

export interface OsCodeContextProps {
    catalogs: LoadingDataActions<CatalogDataResponse, CatalogData, Record<string, any>>;
    kpiStandardsCatalog: LoadingDataActions<KpiStandardResponse, KpiStandardData, Record<string, any>>;
    apiCodesCatalog: LoadingDataActions<ApiCodesResponse, ApiCodesData, Record<string, any>>;
    clientsData: LoadingDataActions<ClientResponse, ClientData, Record<string, any>>;
    renderFilters: JSX.Element;
    formFilterRef: React.MutableRefObject<FormComponentPropsRef>;
    filtersRef: React.MutableRefObject<IFormField[]>;
    catalogItems: Record<string, any[]>;
    onGetCatalogs: (enableLoading?: boolean, typeLoading?: TypeLoading) => Promise<void>;
    onGetKpiStandards: (enableLoading?: boolean, typeLoading?: TypeLoading) => Promise<void>;    
    onGetAllActiveClients: (enableLoading?: boolean, typeLoading?: TypeLoading) => Promise<void>;
}