import { consoleLog } from 'library-generic';
import { useCallback, useRef, useState } from 'react';
import { en as enPlatform, Languages } from 'shared-types';
import { en as enProduct } from 'shared-types-product';

const useDictionaryProvider = () => {
    const [lang] = useState<Languages>(Languages.en);
    const langRef = useRef<Languages>(Languages.en);
    langRef.current = lang;

    const getLabelLanguage = useCallback(
        (keyPath: string) => {
            const en = { ...enPlatform, ...enProduct };
            let dictionary = undefined;
            try {
                switch (langRef?.current) {
                    default:
                        dictionary = en;
                        break;
                }
                return keyPath.split('.').reduce((acc, key) => acc?.[key], dictionary);
            } catch (error) {
                consoleLog('getLabelLanguage', error);
            }
        },
        [langRef?.current]
    );

    return {
        langRef,
        getLabelLanguage,
    };
};

export default useDictionaryProvider;
