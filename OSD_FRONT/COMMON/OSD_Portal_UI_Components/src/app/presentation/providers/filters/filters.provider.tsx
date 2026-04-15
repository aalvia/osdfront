import React, { createContext, useMemo } from 'react';
import { GeneralFilterContextProps } from 'shared-types';
import useFiltersProvider from './filters.hook';

const GeneralFilterContext = createContext({} as GeneralFilterContextProps);

const GeneralFilterProvider = (props: any) => {
    const { generalFilters, changeGeneralFilter } = useFiltersProvider();

    const values: GeneralFilterContextProps = useMemo(
        () => ({
            generalFilters,
            changeGeneralFilter,
        }),
        [generalFilters]
    );

    return <GeneralFilterContext.Provider value={values}>{props.children}</GeneralFilterContext.Provider>;
};

export { GeneralFilterContext, GeneralFilterProvider };
