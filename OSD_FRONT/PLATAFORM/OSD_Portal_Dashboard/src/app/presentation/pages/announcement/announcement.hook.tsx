import { useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';

export const useAnnouncementHook = () => {
    const location = useLocation();
    const [dashboardType, setDashboardType] = useState<string | null>(null);

    useEffect(() => {
        // Obtener el tipo de dashboard del estado de navegación
        if (location.state && location.state.dashboardType) {
            setDashboardType(location.state.dashboardType);
        }
    }, [location]);

    return {
        dashboardType
    };
};