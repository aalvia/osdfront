import { useMemo } from 'react';
import { CatalogData, ElementIteration, FormItemsDataProps } from 'shared-types';

export const useFormItemsData = <T = CatalogData,>(props?: FormItemsDataProps<T>) => {
    const {
        data,
        hookData,
        dependency,
        keyExtractor = (item: T): ElementIteration => {
            const data = item as unknown as CatalogData;
            return {
                code: data.idDetail,
                name: data.value,
            };
        },
        dependencyValue = null,
    } = props ?? {};

    const items: ElementIteration[] = useMemo(() => {
        let itemsResult: ElementIteration[] = dependency ? null : dependencyValue;
        if (Array.isArray(data)) {
            itemsResult = data.map((item: T) => keyExtractor(item));
        } else if (hookData?.dataRef?.current) {
            itemsResult = hookData.existDataList() ? hookData.getDataList().map((item: T) => keyExtractor(item)) : [];
        }
        return itemsResult;
    }, [hookData?.dataRef?.current, dependency, data]);

    return items;
};
