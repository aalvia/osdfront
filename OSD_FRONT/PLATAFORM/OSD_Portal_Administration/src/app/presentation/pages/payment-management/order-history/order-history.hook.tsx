import { useEffect } from "react";
import { consoleLog } from "services/console-log.helper";
import { PaymentController } from "services/payment.controller";
import { onCancelGetAllInvoices } from "services/payment.use-cases";
import { InvoiceListData, InvoiceListResponse, ResponseCodeDB, TypeLoading } from "shared-types";
import { useLoadingData } from "ui_components/loading-data.hook";

export const useOrderHistoryHook = () => {
    const findData = useLoadingData<InvoiceListResponse, InvoiceListData>({ dataKey: 'data' });

    useEffect(() => {
        onGetInitData()
        return () => {
            onCancelGetAllInvoices?.()
        }
    }, []);

    const onGetInitData = () => {
        onGetAllInvoices()
    }

    const onGetAllInvoices = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        findData.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const result = await PaymentController.getAllInvoices();
        consoleLog('onGetAllInvoices', result)
        if (result?.status === ResponseCodeDB.success) findData.onChangePage(true)
        findData.setData(result)
        findData.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
    }

    return {
        findData
    }
}