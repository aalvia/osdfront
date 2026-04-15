import { Dispatch, MutableRefObject, SetStateAction } from 'react';

import { TypeLoading } from './';
import { ResponseCodeDB } from '../library-generic';

export interface ILoading {
    find?: boolean;
    page?: boolean;
    refresh?: boolean;
    search?: boolean;
    modal?: boolean;
}

export interface ILoadingData {
    dataKey?: string;
    status?: number;
    find?: boolean;
}

export interface LoadingDataActions<T = any, TData = any, TFilter = Record<string, any>> {
    loadingsRef: MutableRefObject<ILoading>;
    filters: TFilter;
    filtersRef: MutableRefObject<TFilter>;
    data: T;
    dataRef: MutableRefObject<T>;
    page: number;
    pageRef: MutableRefObject<number>;
    maxPage: number;
    maxPageRef: MutableRefObject<number>;
    scrollBeginRef: MutableRefObject<boolean>;
    canPaginate: boolean;
    emptyMessage?: string;
    statusCode?: ResponseCodeDB;
    sortRef: MutableRefObject<TFilter>;
    setLoadings: Dispatch<SetStateAction<ILoading>>;
    setFilters: Dispatch<any>;
    setData: Dispatch<any>;
    setPage: Dispatch<SetStateAction<number>>;
    setMaxPage: Dispatch<SetStateAction<number>>;
    setScrollBegin: Dispatch<SetStateAction<boolean>>;
    existDataList: () => boolean;
    existData: () => boolean;
    getDataList: () => TData[];
    getData: () => TData;
    getReasonDataRequest: () => any;
    onChangePage: (reset?: boolean) => void;
    onUpdateDataList: (newList: TData[], itemKey?: string) => void;
    updateDataListById: (updatedItem: TData, itemKey?: string) => void;
    clearDataSession: () => void;
    onChangeLoading: (value: boolean, type?: TypeLoading, enable?: boolean) => void;
    onSortDataTable: (data: TFilter) => void;
}
