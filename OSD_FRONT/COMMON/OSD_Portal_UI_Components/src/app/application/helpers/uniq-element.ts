import _ from 'lodash';

export const uniqElement = <T>(a: T[], key: any): T[] => {
    let seen = new Set();
    return a.filter(item => {
        let k = key(item);
        return seen.has(k) ? false : seen.add(k);
    });
}

export const hasDuplicateField = <T>(
    data: T[],
    newItem: T,
    keyExtractor: (item: T) => any,
    idExtractor?: (item: T) => any
): boolean => {
    return _.some(data, item =>
        keyExtractor(item) === keyExtractor(newItem) &&
        (!idExtractor || idExtractor(item) !== idExtractor(newItem))
    );
};
