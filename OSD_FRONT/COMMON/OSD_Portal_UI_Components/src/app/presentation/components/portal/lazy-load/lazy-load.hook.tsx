import { useEffect, useState, useRef, lazy, LazyExoticComponent } from "react";
import { useLocation } from "react-use";
import { NotFoundPageComponent } from "../..";
import { LazyLoadComponentProps } from "shared-types";

export const useLazyLoadHook = ({ module, component }: LazyLoadComponentProps) => {
    const [LazyComp, setLazyComp] = useState<LazyExoticComponent<any> | null>(null);
    const { pathname } = useLocation();
    const loadId = useRef(0);

    useEffect(() => {
        const currentId = ++loadId.current;
        setLazyComp(null); // Reset antes de cargar nuevo

        const load = async () => {
            try {
                const mod = await module();
                if (loadId.current !== currentId) return;

                const LoadedComponent = mod?.[component] || NotFoundPageComponent;

                const LazyComponent = lazy(() =>
                    Promise.resolve({ default: LoadedComponent })
                );

                setLazyComp(() => LazyComponent);
            } catch {
                const NotFoundLazy = lazy(() =>
                    Promise.resolve({ default: NotFoundPageComponent })
                );
                setLazyComp(() => NotFoundLazy);
            }
        };

        load();
    }, [component, pathname]);

    return {
        LazyComp
    };
};
