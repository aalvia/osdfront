import React, { createContext, useMemo } from 'react';
import { DictionaryContextProps } from 'shared-types';

import useDictionaryProvider from './dictionary.hook';

const DictionaryContext = createContext({} as DictionaryContextProps);

const DictionaryProvider = (props: any) => {
    const { langRef, getLabelLanguage } = useDictionaryProvider();

    const values: DictionaryContextProps = useMemo(
        () => ({
            getLabelLanguage,
        }),
        [langRef]
    );

    return <DictionaryContext.Provider value={values}>{props.children}</DictionaryContext.Provider>;
};

export { DictionaryContext, DictionaryProvider };
