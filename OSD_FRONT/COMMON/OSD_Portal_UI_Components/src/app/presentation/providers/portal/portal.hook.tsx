import { consoleLog, generateUuid, readSessionStorage, SecurityController } from 'library-generic';
import { useCallback, useContext, useEffect, useRef, useState } from 'react';
import {
    ElementIteration,
    EnterPrisePoliciesData,
    EnterprisePoliciesResponse,
    ResponseCodeDB,
    SessionStorageKey,
    ToastPosition,
    TypeLoading,
    UserProfileType,
    UserReport,
} from 'shared-types';
import { transformResourceData } from '../../../application';
import { useActivePermission, useLoadingData } from '../../hooks';
import { UserContext } from '../user';
import { ToastContext } from '../toast';

const usePortalProvider = () => {
    const { authToken, userData } = useContext(UserContext);
    const { showToast } = useContext(ToastContext);

    const { hasPermissionProfile } = useActivePermission();

    const accessToken = useLoadingData<string>();
    const enterprisePolicies = useLoadingData<EnterprisePoliciesResponse, EnterPrisePoliciesData>({ dataKey: 'data' });

    const [modules, setModules] = useState<ElementIteration[]>([]);
    const modulesRef = useRef<ElementIteration[]>([]);
    modulesRef.current = modules;

    const [selectedModule, setSelectedModule] = useState<ElementIteration>(null);
    const selectedModuleRef = useRef<ElementIteration>(null);
    selectedModuleRef.current = selectedModule;

    useEffect(() => {
        onFillModuleItems();
    }, [authToken, userData]);

    const onFillModuleItems = (reports: UserReport[] = []) => {
        let filterData = [];
        consoleLog('onFillModuleItems', reports);
        if (userData?.resources?.length > 0) {
            let auxReports = hasPermissionProfile([UserProfileType.OSDBI, UserProfileType.OSDMK])
                ? reports
                : userData?.reports;
            filterData = transformResourceData(userData?.resources, auxReports);
        }
        setModules(filterData);
    };

    useEffect(() => {
        /** onGetAccessToken(); */
    }, []);

    useEffect(() => {
        onGetEnterprisePolicies();
    }, [accessToken?.dataRef?.current]);

    const onChangeSelectedModule = useCallback(
        (item: ElementIteration) => {
            if (item?.extraData?.url !== selectedModuleRef?.current?.extraData?.code) {
                setSelectedModule({ ...item });
            }
        },
        [selectedModuleRef?.current?.extraData?.url]
    );

    const onGetAccessToken = async () => {
        if (authToken?.dataRef?.current) return null;
        accessToken.onChangeLoading(true);
        await SecurityController.generateAccessToken();
        const token = readSessionStorage(SessionStorageKey.accessToken);
        accessToken.setData(token);
        accessToken.onChangeLoading(false);
    };

    const onGetEnterprisePolicies = async (enableLoading = true, typeLoading: TypeLoading = TypeLoading.find) => {
        enterprisePolicies.onChangeLoading(true, typeLoading, enableLoading);
        const result = await SecurityController.enterprisePolicies();
        enterprisePolicies.setData(result);
        enterprisePolicies.onChangeLoading(false);
    };

    /** useCountDown({
        date: getDateValueToken(MutationContext.generateAccessToken),
        enable: !authToken?.dataRef?.current,
        endExpireInterval: false,
        onExpireTime: onGetAccessToken,
    }); */

    const copyToClipboard = (text: string, toastId = generateUuid()) => {
        navigator.clipboard
            .writeText(text)
            .then(() => {
                showToast(
                    {
                        id: toastId,
                        title: '',
                        subtitle: 'Copied to Clipboard.',
                        resultCode: ResponseCodeDB.success,
                    },
                    {
                        position: ToastPosition.bottomRight,
                    }
                );
            })
            .catch((err) => {
                consoleLog('Copy Error', err);
                showToast(
                    {
                        id: toastId,
                        title: '',
                        subtitle: 'Error to Copy to Clipboard.',
                        resultCode: ResponseCodeDB.error,
                    },
                    {
                        position: ToastPosition.bottomRight,
                    }
                );
            });
    };

    return {
        accessToken,
        enterprisePolicies,
        selectedModuleRef,
        modulesRef,
        authToken,
        onChangeSelectedModule,
        onFillModuleItems,
        copyToClipboard,
    };
};

export default usePortalProvider;
