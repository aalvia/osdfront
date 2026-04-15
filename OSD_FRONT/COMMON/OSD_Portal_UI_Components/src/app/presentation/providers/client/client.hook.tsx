import { consoleLog, decryptValueWithUserAES, deleteSessionStorage, encryptValueWithUserAES, onCancelToken, readSessionStorage, SecurityController, writeSessionStorage } from "library-generic"
import { useCallback, useContext, useEffect, useMemo, useRef, useState } from "react"
import {
    ClientRelatedReportData,
    ClientRelatedReportResponse,
    ElementIteration,
    QueryContext,
    SessionStorageKey,
    TypeLoading,
    UserProfileType,
} from 'shared-types';
import { useActivePermission, useLoadingData } from '../../hooks';
import { UserContext } from '../user';

const useClientProvider = () => {
    const { hasPermissionProfile } = useActivePermission();

    const { userData } = useContext(UserContext);

    const clientData = useLoadingData<ClientRelatedReportResponse, ClientRelatedReportData>({ dataKey: 'data' });
    const [showReportSelector, setShowReportSelector] = useState(false);
    const [selectedClient, setSelectedClient] = useState<ElementIteration>(null);
    const selectedClientRef = useRef<ElementIteration>(null);
    selectedClientRef.current = selectedClient;
    const [clientSectionShown, setClientSectionShown] = useState(false);

    useEffect(() => {
        return () => {
            onCancelToken(QueryContext.getClientsWithRelatedReportBI);
        };
    }, []);

    useEffect(() => {
        onGetClientsReportBI();
    }, [userData]);

    useEffect(() => {
        if (hasPermissionProfile(UserProfileType.OSDMK) && readSessionStorage(SessionStorageKey.idExternalEnterpriseMk)) {
            const idExternalEnterprise = decryptValueWithUserAES(
                readSessionStorage(SessionStorageKey.idExternalEnterpriseMk)
            );
            if (clientData.existDataList()) {
                const clientFind = clientData
                    .getDataList()
                    .find((item) => item.idExternalEnterprise === idExternalEnterprise);
                if (clientFind) {
                    const selectedClientAux = {
                        code: clientFind.idExternalEnterprise,
                        name: clientFind.name,
                        extraData: {
                            logo: clientFind?.logo,
                            email: clientFind?.email,
                            reports: clientFind?.reports,
                            phone: clientFind?.enterprisePhone,
                            idTax: clientFind?.idTax,
                        },
                    };
                    setSelectedClient({ ...selectedClientAux });
                }
            }
        } else if (readSessionStorage(SessionStorageKey.idExternalEnterpriseMk)) {
            deleteSessionStorage(SessionStorageKey.idExternalEnterpriseMk);
        }
    }, [clientData?.dataRef?.current?.data]);

    const onGetClientsReportBI = async (enableLoading = true, typeLoading: TypeLoading = TypeLoading.find) => {
        const access = hasPermissionProfile([UserProfileType.OSDBI, UserProfileType.OSDMK]);
        if (access) {
            clientData.onChangeLoading(true, typeLoading, enableLoading);
            const result = await SecurityController.getClientsWithRelatedReportBI();
            consoleLog('onGetClientsReportBI', result, access);
            clientData.setData(result);
            clientData.onChangeLoading(false, typeLoading, enableLoading);
        }
    };

    const setIdExternalEnterpriseMk = (item: ElementIteration) => {
        if (hasPermissionProfile(UserProfileType.OSDMK)) {
            if (item?.code) {
                const idExternalEnterprise = encryptValueWithUserAES(item?.code);
                writeSessionStorage(SessionStorageKey.idExternalEnterpriseMk, idExternalEnterprise?.data);
            } else {
                deleteSessionStorage(SessionStorageKey.idExternalEnterpriseMk);
            }
        }
    };

    const onChangeSelectedClient = useCallback(
        (item: ElementIteration) => {
            setIdExternalEnterpriseMk(item);
            if (item?.code !== selectedClientRef?.current?.code) {
                setSelectedClient(item);
            }
        },
        [selectedClientRef?.current?.code, userData]
    );

    const clientItems: ElementIteration[] = useMemo(() => {
        let items = [];
        if (clientData.existDataList()) {
            items = clientData.getDataList().map((item) => ({
                code: item.idExternalEnterprise,
                name: item.name,
                extraData: {
                    logo: item?.logo,
                    email: item?.email,
                    reports: item?.reports,
                    phone: item?.enterprisePhone,
                    idTax: item?.idTax,
                },
            }));
        }
        return items;
    }, [clientData?.dataRef?.current?.data]);

    const idExternalEnterprise = useMemo(() => {
        let idExternalEnterprise = null;
        if (hasPermissionProfile(UserProfileType.OSDMK)) {
            idExternalEnterprise = selectedClient?.code ?? userData?.userInfo?.idExternalEnterprise;
        } else {
            idExternalEnterprise = userData?.userInfo?.idExternalEnterprise;
        }
        return idExternalEnterprise;
    }, [userData, selectedClient]);

    return {
        clientItems,
        selectedClientRef,
        clientData,
        showReportSelector,
        clientSectionShown,
        idExternalEnterprise,
        onChangeSelectedClient,
        setShowReportSelector,
        setClientSectionShown,
    };
};

export default useClientProvider;
