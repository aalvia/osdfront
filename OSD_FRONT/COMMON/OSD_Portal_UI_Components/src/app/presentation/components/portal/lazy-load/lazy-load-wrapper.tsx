import React, { Suspense } from "react";

interface Props {
    LazyComponent: React.LazyExoticComponent<React.ComponentType> | null;
}

export const LazyLoaderWrapper = ({ LazyComponent }: Props) => {
    return (
        <Suspense fallback={<div style={{ height: "100vh", background: "#fff" }}>Cargando...</div>}>
            {LazyComponent ? <LazyComponent /> : null}
        </Suspense>
    );
};
