import { useCallback } from 'react';

export const usePartial = (fn: any, dependencies) => {

    const fnCallback = useCallback(fn, dependencies);
    const partialFn = useCallback((...args) => fnCallback.bind(null, ...args), [fnCallback]);
    return partialFn;
    
};