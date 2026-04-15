import { CriteriaSortType } from "shared-types";
import moment from "moment";
import { consoleLog } from "library-generic";

export const sortListByCriteria = <T>(
    type: CriteriaSortType,
    list: T[] = [],
    keyExtractor?: (item: T) => any,
    desc = true,
): T[] => {
    try {
        if (!list?.length) return [];

        switch (type) {
            case CriteriaSortType.number:
                return sortByNumbers(list, desc, keyExtractor);
            case CriteriaSortType.date:
                return sortByDates(list, desc, keyExtractor);
            case CriteriaSortType.text:
                return sortByText(list, desc, keyExtractor);
            default:
                return list;
        }
    } catch (error) {
        consoleLog('sortListByCriteria', error)
        return []
    }
};

const sortByNumbers = <T>(
    list: T[],
    descending = true,
    keyExtractor?: (item: T) => any
): T[] => {
    return [...list].sort((a, b) => {
        const valA = Number(keyExtractor ? keyExtractor(a) : a) || 0;
        const valB = Number(keyExtractor ? keyExtractor(b) : b) || 0;
        return descending ? valB - valA : valA - valB;
    });
};

const sortByDates = <T>(
    list: T[],
    descending = true,
    keyExtractor?: (item: T) => any
): T[] => {
    return [...list].sort((a, b) => {
        const dateA = moment(keyExtractor ? keyExtractor(a) : a);
        const dateB = moment(keyExtractor ? keyExtractor(b) : b);
        return descending ? dateB.diff(dateA) : dateA.diff(dateB);
    });
};

const sortByText = <T>(
    list: T[],
    descending = true,
    keyExtractor?: (item: T) => any
): T[] => {
    return [...list].sort((a, b) => {
        const valA = String(keyExtractor ? keyExtractor(a) : a).toLowerCase();
        const valB = String(keyExtractor ? keyExtractor(b) : b).toLowerCase();
        return descending ? valB.localeCompare(valA) : valA.localeCompare(valB);
    });
};
