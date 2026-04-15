import { consoleLog, PaymentController } from 'library-generic';
import { useContext, useEffect, useState } from 'react';
import { IDeleteRate, IEditRateDataRequest, ResponseCodeDB, ToastActionId } from 'shared-types';
import { ToastContext } from '../../../../providers';

const toastEditId = ToastActionId.payment + '_edit';
const toastDeleteId = ToastActionId.payment + '_delete';
export const useDataTableRate = ({ props }) => {
    const { hideToast, showToast } = useContext(ToastContext);
    const [ratesData, setRatesData] = useState([]);

    useEffect(() => {
        consoleLog(props);
        setRatesData(props);
    }, [props]);

    const deleteRateData = async (value) => {
        hideToast(toastDeleteId);
        const response = await PaymentController.deleteRate(value);
        showToast({ id: toastDeleteId, title: 'Delete Rate', subtitle: response.message, resultCode: response.status });
        if (response.status != ResponseCodeDB.success) return false;
        return true;
    };

    const editRateDate = async (value) => {
        hideToast(toastEditId);
        const response = await PaymentController.editRate(value);
        showToast({ id: toastEditId, title: 'Edit Rate', subtitle: response.message, resultCode: response.status });
        if (response.status != ResponseCodeDB.success) return false;
        return true;
    };

    const onRowEditComplete = async (e) => {
        const { newData, index } = e;

        const editData: IEditRateDataRequest = {
            idRate: newData.idRate,
            name: newData.name,
            description: newData.description,
            costPerMobile: parseFloat(newData.costPerMobile),
            costPerLocation: parseFloat(newData.costPerLocation),
            costPerUser: parseFloat(newData.costPerUser),
            discount: parseFloat(newData.disccount),
            codeProduct: newData.codeProduct,
        };

        const response = await editRateDate(editData);

        if (!response) return;

        const updatedRates = [...ratesData];

        const normalizedData = {
            ...newData,
            costPerMobile: parseFloat(newData.costPerMobile ?? 0).toFixed(2),
            costPerLocation: parseFloat(newData.costPerLocation ?? 0).toFixed(2),
            costPerUser: parseFloat(newData.costPerUser ?? 0).toFixed(2),
        };

        updatedRates[index] = normalizedData;
        setRatesData(updatedRates);
    };

    const onRowDeleteComplete = async (e) => {
        const deleteData: IDeleteRate = {
            idRate: e.idRate,
            codeProduct: e.codeProduct,
        };

        const response = await deleteRateData(deleteData);
        if (response) {
            const updatedRates = ratesData.filter((rate) => rate.idRate !== e.idRate);
            setRatesData(updatedRates);
        }
    };

    return {
        getRatesData: ratesData,
        onRowEditComplete,
        onRowDeleteComplete,
    };
};
