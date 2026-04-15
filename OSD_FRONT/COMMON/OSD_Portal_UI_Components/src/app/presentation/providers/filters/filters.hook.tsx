import { useState } from 'react';
import { GeneralFilter, IFormField } from 'shared-types';

const useFiltersProvider = () => {
    const [generalFilters, setGeneralFilters] = useState<GeneralFilter>({});

    const changeGeneralFilter = (key: string, data: IFormField[]) => {
        setGeneralFilters({
            ...generalFilters,
            [key]: data,
        });
    };

    return {
        generalFilters,
        changeGeneralFilter,
    };
};

export default useFiltersProvider;
