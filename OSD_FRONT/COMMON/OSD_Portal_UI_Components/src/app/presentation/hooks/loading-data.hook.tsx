import { useCallback, useMemo, useRef, useState } from 'react';
import { useNetworkState } from 'react-use';
import {
    HTTP_REQUEST_ERROR,
    ILoading,
    ILoadingData,
    LoadingDataActions,
    ResponseCodeDB,
    ResponseCodeStatus,
    TypeLoading,
} from 'shared-types';

import { changeLoadingValue, changePage, updateDataList } from '../../application';

export const useLoadingData = <T, TData = any, TFilter = Record<string, any>>(
    props?: ILoadingData
): LoadingDataActions<T, TData, TFilter> => {
    const { dataKey, status = ResponseCodeDB.success, find = false } = { ...props };

    const { online } = useNetworkState();

    const [loadings, setLoadings] = useState<ILoading>({
        find,
        modal: false,
        page: false,
        refresh: false,
        search: false,
    });
    const loadingsRef = useRef<ILoading>({
        find: false,
        modal: false,
        page: false,
        refresh: false,
        search: false,
    });
    loadingsRef.current = loadings;

    const [filters, setFilters] = useState<TFilter>(null);
    const filtersRef = useRef<TFilter>(null);
    filtersRef.current = filters;

    const [data, setData] = useState<T | null>(null);
    const dataRef = useRef<T | null>(null);
    dataRef.current = data;

    const [page, setPage] = useState(1);
    const pageRef = useRef(1);
    pageRef.current = page;

    const [maxPage, setMaxPage] = useState(Infinity);
    const maxPageRef = useRef(Infinity);
    maxPageRef.current = maxPage;

    const [scrollBegin, setScrollBegin] = useState(false);
    const scrollBeginRef = useRef(false);
    scrollBeginRef.current = scrollBegin;

    const [sort, setSort] = useState<TFilter>(null);
    const sortRef = useRef<TFilter>(null);
    sortRef.current = sort;

    const getValueFromNestedObject = useCallback((): any => {
        let value = { ...dataRef.current };
        const values = dataKey?.split?.('.')?.reduce?.((acc, key) => acc && acc[key], value);
        return values;
    }, [dataRef?.current, dataKey]);

    const existDataList = useCallback(() => {
        let exist = false;
        const list: T[] = getValueFromNestedObject();
        if (dataRef?.current?.['status'] === status && list?.length > 0) {
            exist = true;
        }
        return exist;
    }, [dataRef?.current]);

    const getDataList = useCallback(() => {
        let list: TData[] = [];
        if (existDataList()) {
            list = getValueFromNestedObject();
        }
        return [...list];
    }, [dataRef?.current]);

    const existData = useCallback(() => {
        let exist = false;
        const object: T = getValueFromNestedObject();
        if (data?.['status'] === status && Object.keys(object).length > 0) {
            exist = true;
        }
        return exist;
    }, [data]);

    const getData = useCallback(() => {
        let object: TData = null;
        if (existData()) {
            object = { ...getValueFromNestedObject() };
        }
        return object;
    }, [data]);

    const getReasonDataRequest = useCallback(() => {
        let reason = null;
        if (dataRef?.current?.['status'] !== status && dataRef?.current?.['message']) {
            reason = dataRef.current['message'];
        }
        return reason;
    }, [dataRef?.current]);

    const onChangePage = useCallback(
        (reset?: boolean) => {
            changePage(pageRef, setPage, reset);
        },
        [pageRef?.current]
    );

    // For Scroll Pagination
    const onUpdateDataList = useCallback(
        (newList: TData[], itemKey: string = 'code') => {
            const oldList = getDataList();
            updateDataList(dataRef, setData, oldList, newList, dataKey, itemKey);
            if (newList?.length > 0) onChangePage();
        },
        [dataRef?.current]
    );

    // For Updating or Adding Single Item in List
    const updateDataListById = useCallback(
        (updatedItem: TData, itemKey: string = 'code') => {
            const oldList = getDataList();
            const auxData = { ...dataRef.current };
            if (oldList.some((item) => item[itemKey] === updatedItem[itemKey])) {
                auxData[dataKey] = oldList.map((item) => (item[itemKey] === updatedItem[itemKey] ? updatedItem : item));
            } else {
                auxData[dataKey] = [...oldList, updatedItem];
            }
            setData(auxData);
        },
        [dataRef?.current]
    );

    const onChangeLoading = useCallback(
        (value: boolean, type = TypeLoading.find, enable = true) => {
            changeLoadingValue(
                {
                    ...loadingsRef,
                    current: {
                        ...loadingsRef.current,
                        [type]: value,
                    },
                },
                setLoadings,
                enable,
                type
            );
        },
        [loadingsRef?.current]
    );

    const clearDataSession = useCallback(() => {
        if (dataRef?.current) {
            setData(null);
        }
    }, [dataRef?.current]);

    const canPaginate = useMemo(() => {
        let auxCanPaginate = false;
        const auxCurrentPage = pageRef.current + 1;
        const existNext = auxCurrentPage < maxPageRef?.current;
        if (!loadingsRef?.current?.page && existNext) {
            auxCanPaginate = getDataList().length > 0;
        }
        return auxCanPaginate;
    }, [dataRef?.current, pageRef?.current, maxPageRef?.current, loadingsRef?.current]);

    const emptyMessage = useMemo(() => {
        if (!online) {
            return HTTP_REQUEST_ERROR[ResponseCodeStatus.errorNetwork];
        }
        let message = dataRef?.current?.['message'];
        if (Array.isArray(dataRef?.current?.['data']) && dataRef?.current?.['data']?.length <= 0) {
            message = "It looks like this list is currently empty. We couldn't find any items to display.";
        }
        return message;
    }, [dataRef?.current?.['data'], dataRef?.current?.['message'], online]);

    const statusCode = useMemo(() => {
        if (!online) {
            return ResponseCodeDB.error;
        }
        let status = dataRef?.current?.['status'];
        return status;
    }, [dataRef?.current?.['status'], online]);

    const onSortDataTable = (data: TFilter) => {
        setSort({ ...data });
    };

    return {
        loadingsRef,
        filters: filtersRef?.current,
        filtersRef,
        data: dataRef?.current,
        dataRef,
        page: pageRef?.current,
        pageRef,
        maxPage: maxPageRef?.current,
        maxPageRef,
        scrollBeginRef,
        canPaginate,
        emptyMessage,
        statusCode,
        sortRef,

        setLoadings,
        setFilters,
        setData,
        setPage,
        setMaxPage,
        setScrollBegin,
        existDataList,
        existData,
        getDataList,
        getData,
        getReasonDataRequest,
        onChangePage,
        onUpdateDataList,
        updateDataListById,
        clearDataSession,
        onChangeLoading,
        onSortDataTable,
    };
};
