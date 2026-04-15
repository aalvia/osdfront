import { SecurityController } from "library-generic";
import { useEffect, useMemo, useState } from "react";
import { ClientData, ClientResponse, ResponseCodeDB } from "shared-types";
import { useLoadingData } from "../../../../hooks";
import { useGetRateTableData } from "../hooks/get-rate-table-data.hook";
import { off, on } from "../hooks/rate-event-emit.hook";

export const UseSidebarRateHook = () => {
    const clients = useLoadingData<ClientResponse, ClientData>({ dataKey: 'data' });

    const [isClientsLoaded, setIsClientsLoaded] = useState(false);
    const [clientId, setClientId] = useState<string | null>(null);
    const [reloadKey, setReloadKey] = useState(0);

    const ratesList = useGetRateTableData(clientId, reloadKey);

    const loadClientData = async () => {
        const response = await SecurityController.getAllActiveClients();
        if (response.status === ResponseCodeDB.success) {
            clients.setData(response);
            return true;
        }
        return false;
    };

    useEffect(() => {
        const fetchData = async () => {
            const clientsLoaded = await loadClientData();
            if (clientsLoaded) { setIsClientsLoaded(true) }
        };
        fetchData();
    }, []);

    useEffect(() => {
        const handleIdRatesByClient = (data: string) => {
            setClientId(data);
            setReloadKey(prev => prev + 1);
        }

        on("dropdownRateID", handleIdRatesByClient);

        return () => { off("dropdownRateID", handleIdRatesByClient); };
    }, []);

    useEffect(() => {
        const handleIdRatesByClientForForm = (data: string) => {
            setClientId(data);
            setReloadKey(prev => prev + 1);
        }

        on("sendIDToData", handleIdRatesByClientForForm);

        return () => { off("sendIDToData", handleIdRatesByClientForForm); };
    }, []);

    const memoizedClients = useMemo(() => clients, [clients.data]);
    const isDataLoaded = isClientsLoaded;

    return {
        ratesList: ratesList.getDataList(),
        clients: memoizedClients,
        isDataLoaded,
    };
};
