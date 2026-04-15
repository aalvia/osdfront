import { consoleLog, PaymentController } from "library-generic";
import { useEffect } from "react";
import { IGetRatesData, ResponseCodeDB } from "shared-types";
import { useLoadingData } from "../../../../hooks";


export const useGetRateTableData = (data?: string, reloadKey?: number) => {
    const ratesList = useLoadingData({ dataKey: 'data' });

    const loadRatesData = async () => {
        const UUIDres: IGetRatesData = { idExternalEnterprise: data ?? null };
        const response = await PaymentController.getRatesByClient(UUIDres);
        consoleLog('responseDatatable', response, UUIDres)
        if (response.status === ResponseCodeDB.success) {
            ratesList.setData(response);
            return true;
        }
        return false;
    };

    useEffect(() => {
        loadRatesData();
    }, [data, reloadKey]);

    return ratesList;
};
