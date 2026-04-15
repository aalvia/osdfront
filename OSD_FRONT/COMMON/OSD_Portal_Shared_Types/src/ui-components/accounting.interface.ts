import { AccountMapData, AccountMapResponse, AccountNotMapBase, AccountNotMapData, AccountNotMapResponse, AllAccountResponse } from "../library-generic";
import { TypeLoading } from "./loading-data.enum";
import { LoadingDataActions } from "./loading-data.interface";
import { FormComponentPropsRef, IFormField } from "./ui";

export interface AccountNotMapContextProps {
    accounts: LoadingDataActions<AccountNotMapResponse, AccountNotMapData, Record<string, any>>;
    allAccounts: LoadingDataActions<AllAccountResponse, AccountNotMapBase, Record<string, any>>;
    renderFilters: JSX.Element;
    formFilterRef: React.MutableRefObject<FormComponentPropsRef>;
    filtersRef: React.MutableRefObject<IFormField[]>;
    onGetAllAccountsWithFilter: (enableLoading?: boolean, typeLoading?: TypeLoading) => Promise<void>;
    onGetAllActiveAccounts: (enableLoading?: boolean, typeLoading?: TypeLoading) => Promise<void>;
}

export interface AccountMapContextProps {
    findData: LoadingDataActions<AccountMapResponse, AccountMapData, Record<string, any>>;
    renderFilters: JSX.Element;
    formFilterRef: React.MutableRefObject<FormComponentPropsRef>;
    filtersRef: React.MutableRefObject<IFormField[]>;
    onGetClientsByPrefix: (enableLoading?: boolean, typeLoading?: TypeLoading) => Promise<void>;
    onGetAllAccountsMap: (enableLoading?: boolean, typeLoading?: TypeLoading) => Promise<void>;
}