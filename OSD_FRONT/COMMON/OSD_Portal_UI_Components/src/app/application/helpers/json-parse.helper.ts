import _ from 'lodash';
import { truncateText } from '.';

export const truncateLongValues = (input: unknown, maxLength: number = 70): any => {
    if (typeof input === 'string' && input.length > maxLength) {
        return truncateText(input, maxLength);
    }

    if (typeof input === 'object' && input !== null) {
        if (Array.isArray(input)) {
            return input.map((item) => truncateLongValues(item, maxLength));
        }

        const truncatedObj: Record<string, any> = {};
        for (const key in input) {
            if (input.hasOwnProperty(key)) {
                truncatedObj[key] = truncateLongValues(input[key], maxLength);
            }
        }
        return truncatedObj;
    }

    return input;
};

export const parseJson = (input: unknown): object => {
    if (typeof input === 'string') {
        try {
            const parsedData = JSON.parse(input);
            if (typeof parsedData === 'object' && parsedData !== null) {
                return parsedData;
            } else {
                return {};
            }
        } catch (e) {
            return {};
        }
    }

    return typeof input === 'object' && input !== null ? input : {};
};

export const groupItemsWithAlias = (
    items: Record<string, any>[],
    groupBy: string,
    keyMap: Record<string, string>,
    mapFn: (item: any) => any = (item) => ({
        code: item?.idDetail,
        name: item?.value,
    }),
    defaultValue = []
) => {
    const grouped = _.mapValues(_.groupBy(items, groupBy), (group) => group.map(mapFn));
    const result = Object.entries(keyMap).reduce((acc, [originalKey, aliasKey]) => {
        acc[aliasKey] = grouped[originalKey] || defaultValue;
        return acc;
    }, {} as Record<string, any[]>);
    return result;
};
