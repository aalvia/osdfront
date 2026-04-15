import { consoleLog, onCancelToken, SecurityController } from 'library-generic';
import { ProviderController } from 'library-generic-product';
import React, { useContext, useEffect, useMemo, useRef, useState } from 'react';
import {
    ClientPrefixData,
    ClientPrefixResponse,
    DropdownFields,
    GenericRequestFields,
    IconFamily,
    IFormField,
    InputIconPosition,
    QueryContext as QueryContextGlobal,
    TypeFormField,
    TypeRadioButton,
    UserProfileType,
} from 'shared-types';
import {
    ManagementsFiltersProps,
    QueryContext,
    TypesClientData,
    TypesClientRequest,
    TypesClientResponse,
} from 'shared-types-product';
import {
    DictionaryContext,
    FormComponent,
    getFieldValue,
    getIndexField,
    IconComponent,
    useActivePermission,
    useLoadingData,
    UserContext,
} from 'ui-components';

import { FilterManagement } from './';

export const useManagementsFiltersHook = (props: ManagementsFiltersProps) => {
    const { datatableLoading } = props;
    const { userData } = useContext(UserContext);
    const { getLabelLanguage } = useContext(DictionaryContext);
    const { hasPermissionProfile } = useActivePermission();

    const { searchPlaceholder, filterTypePlaceholder, filterClientPlaceholder, statusLabel, statusFilterTooltip } =
        getLabelLanguage('providers.common');

    const clientsInfo = useLoadingData<ClientPrefixResponse, ClientPrefixData>({ dataKey: 'data' });
    const typesInfo = useLoadingData<TypesClientResponse, TypesClientData>({ dataKey: 'data' });

    const getAllActiveClientsForProviders = async () => {
        clientsInfo.onChangeLoading(true);
        const result = await SecurityController.getAllActiveClientsForProviders();
        consoleLog('getAllActiveClientsForProviders', result);
        clientsInfo.setData(result);
        clientsInfo.onChangeLoading(false);
    };

    const getTypesForClient = async () => {
        typesInfo.onChangeLoading(true);
        const body: TypesClientRequest = {
            [GenericRequestFields.Client]: filteredClient,
        };
        const result = await ProviderController.getTypesForClient(body);
        consoleLog('getTypesForClient', result, body);
        typesInfo.setData(result);
        typesInfo.onChangeLoading(false);
    };

    const [filterFields, setFilterFields] = useState<IFormField[]>([
        {
            value: null,
            active: true,
            type: TypeFormField.input,
            field: GenericRequestFields.Search,
            placeholder: searchPlaceholder,
            config: {
                sizes: {
                    xs: 6,
                    sm: 4,
                    md: 3,
                    lg: 3,
                    xl: 3,
                    xxl: 3,
                    xxxl: 3,
                },
                input: {
                    isSearch: true,
                    timeOutSearch: 1.5,
                    enableIconInput: true,
                    iconPosition: InputIconPosition.right,
                    icon: (
                        <IconComponent
                            family={IconFamily.ion5}
                            name="IoSearchOutline"
                            size={18}
                            container={{ padding: 0 }}
                        />
                    ),
                },
            },
        },
        {
            value: null,
            active: true,
            type: TypeFormField.dropdown,
            field: FilterManagement.Type,
            placeholder: filterTypePlaceholder,
            config: {
                sizes: {
                    xs: 6,
                    sm: 4,
                    md: 3,
                    lg: 3,
                    xl: 3,
                    xxl: 3,
                    xxxl: 3,
                },
                dropdown: {
                    dataKey: 'code',
                    optionValue: 'code',
                    optionLabel: 'pmsType',
                    onRetryRequest: getTypesForClient,
                },
            },
        },
        {
            value: null,
            type: TypeFormField.dropdown,
            field: GenericRequestFields.Client,
            placeholder: filterClientPlaceholder,
            active: hasPermissionProfile([UserProfileType.SPAU, UserProfileType.OSDA]),
            config: {
                sizes: {
                    xs: 6,
                    sm: 4,
                    md: 3,
                    lg: 3,
                    xl: 3,
                    xxl: 3,
                    xxxl: 3,
                },
                dropdown: {
                    clearable: false,
                    enableFilter: true,
                    dataKey: DropdownFields.Id,
                    optionValue: DropdownFields.Id,
                    optionLabel: DropdownFields.Name,
                    onRetryRequest: getAllActiveClientsForProviders,
                },
            },
        },
        {
            active: true,
            type: TypeFormField.checkBox,
            field: GenericRequestFields.Status,
            tooltip: statusFilterTooltip,
            value: [{ name: statusLabel, code: GenericRequestFields.Status }],
            config: {
                radio: {
                    typeCheckBox: TypeRadioButton.toggle,
                },
                sizes: {
                    xs: 1.5,
                    sm: 1.5,
                    md: 1.5,
                    lg: 1.5,
                    xl: 1.5,
                    xxl: 1.5,
                    xxxl: 1.5,
                },
            },
            extraData: {
                data: [{ name: statusLabel, code: GenericRequestFields.Status }],
            },
        },
    ]);

    const filterFieldsRef = useRef<IFormField[]>([]);
    filterFieldsRef.current = filterFields;

    const filteredSearch = getFieldValue(filterFieldsRef.current, GenericRequestFields.Search);
    const filteredType = getFieldValue(filterFieldsRef.current, FilterManagement.Type);
    const filteredClient = getFieldValue(filterFieldsRef.current, GenericRequestFields.Client);
    const filteredStatus = getFieldValue(filterFieldsRef.current, GenericRequestFields.Status);

    useEffect(() => {
        getAllActiveClientsForProviders();
        return () => {
            onCancelToken?.(QueryContextGlobal.getAllActiveClientsForProviders);
        };
    }, []);

    useEffect(() => {
        if (filteredClient) {
            getTypesForClient();
            return () => {
                onCancelToken?.(QueryContext.getTypesForClient);
            };
        }
    }, [filteredClient]);

    useEffect(() => {
        fillClientField();
    }, [clientsInfo.data]);

    useEffect(() => {
        const auxFilters = [...filterFieldsRef.current];
        const indexClient = getIndexField(auxFilters, GenericRequestFields.Client);
        auxFilters[indexClient].config.dropdown.loading = clientsInfo.loadingsRef.current.find;
        setFilterFields(auxFilters);
    }, [clientsInfo.loadingsRef.current.find]);

    useEffect(() => {
        fillTypeField();
    }, [typesInfo.data]);

    useEffect(() => {
        const auxFilters = [...filterFieldsRef.current];
        const indexType = getIndexField(auxFilters, FilterManagement.Type);
        auxFilters[indexType].config.dropdown.loading = typesInfo.loadingsRef.current.find;
        setFilterFields(auxFilters);
    }, [typesInfo.loadingsRef.current.find]);

    useEffect(() => {
        const auxFilters = [...filterFieldsRef.current];
        const indexSearch = getIndexField(auxFilters, GenericRequestFields.Search);
        auxFilters[indexSearch].config.input.loading = datatableLoading;
        setFilterFields(auxFilters);
    }, [datatableLoading]);

    const fillClientField = () => {
        const auxFilters = [...filterFieldsRef.current];
        const indexClient = getIndexField(auxFilters, GenericRequestFields.Client);
        auxFilters[indexClient].value = userData?.userInfo?.idExternalEnterprise;
        auxFilters[indexClient].extraData = { data: clientsInfo.getDataList() };
        setFilterFields(auxFilters);
    };

    const fillTypeField = () => {
        const auxFilters = [...filterFieldsRef.current];
        const indexType = getIndexField(auxFilters, FilterManagement.Type);
        auxFilters[indexType].value = null; // Reset type when client changes
        auxFilters[indexType].extraData = { data: typesInfo.getDataList() };
        setFilterFields(auxFilters);
    };

    const renderFilters = useMemo(() => {
        return (
            <FormComponent
                fields={filterFields}
                loading={datatableLoading}
                onChangeField={setFilterFields}
                renderBottomSubmitForm={() => <></>}
                containerStyle={{ padding: 0, width: '100%' }}
            />
        );
    }, [filterFields, datatableLoading]);

    return {
        typesInfo,
        clientsInfo,
        filteredSearch,
        filteredType,
        filteredClient,
        filteredStatus,
        renderFilters,
    };
};
