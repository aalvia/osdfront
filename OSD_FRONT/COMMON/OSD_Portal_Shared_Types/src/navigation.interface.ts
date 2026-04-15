import { NavigateOptions } from 'react-router-dom';
import { DataTableActions, TypeLoading } from './ui-components';

export interface PageProps {
    params?: PageParams;
}

export interface PageParams {
    [x: string]: string;
}

export interface NavigationPageOptions extends NavigateOptions {}

export interface NavigationPageProps<TData = any, TActions = DataTableActions> {
    sidebarAction?: TActions;
    itemSelected?: TData;
    setSidebarAction?: React.Dispatch<React.SetStateAction<TActions>>;
    setItemSelected?: React.Dispatch<React.SetStateAction<TData>>;
    callBack?: (enableLoading?: boolean, typeLoading?: TypeLoading) => void;
}
