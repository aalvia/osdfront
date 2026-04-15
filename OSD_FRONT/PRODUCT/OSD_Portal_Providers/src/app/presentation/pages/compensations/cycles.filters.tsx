import { consoleLog, onCancelToken, SecurityController } from 'library-generic';
import React, { useContext, useEffect, useMemo, useRef, useState } from 'react';
import {
    ClientPrefixData,
    ClientPrefixResponse,
    DropdownFields,
    GenericRequestFields,
    IconFamily,
    IFormField,
    InputIconPosition,
    QueryContext,
    TypeFormField,
    TypeRadioButton,
    UserProfileType
} from 'shared-types';
import { CyclesFiltersProps } from 'shared-types-product';
import {
    DictionaryContext,
    FormComponent,
    getFieldValue,
    getIndexField,
    IconComponent,
    useActivePermission,
    useLoadingData,
    UserContext
} from 'ui-components';

export const useCyclesFiltersHook = (props: CyclesFiltersProps) => {
    const { datatableLoading } = props;
    const { userData } = useContext(UserContext);
    const { hasPermissionProfile } = useActivePermission();
    const { getLabelLanguage } = useContext(DictionaryContext);
    const { searchPlaceholder, filterClientPlaceholder, statusLabel, statusFilterTooltip } =
        getLabelLanguage('providers.common');

    const clientsInfo = useLoadingData<ClientPrefixResponse, ClientPrefixData>({
        dataKey: 'data',
    });

    const getAllActiveClientsForProviders = async () => {
        clientsInfo.onChangeLoading(true);
        const result = await SecurityController.getAllActiveClientsForProviders();
        consoleLog('getAllActiveClientsForProviders', result);
        clientsInfo.setData(result);
        clientsInfo.onChangeLoading(false);
    };

    const [filterFields, setFilterFields] = useState<IFormField[]>([
        {
            value: null,
            active: true,
            placeholder: searchPlaceholder,
            type: TypeFormField.input,
            field: GenericRequestFields.Search,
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
                    timeOutSearch: 1,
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
            placeholder: filterClientPlaceholder,
            type: TypeFormField.dropdown,
            field: GenericRequestFields.Client,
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
            tooltip: statusFilterTooltip,
            type: TypeFormField.checkBox,
            field: GenericRequestFields.Status,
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
    const filteredClient = getFieldValue(filterFieldsRef.current, GenericRequestFields.Client);
    const filteredStatus: [] = getFieldValue(filterFieldsRef.current, GenericRequestFields.Status); // Empty = false, [object] = true

    useEffect(() => {
        getAllActiveClientsForProviders();
        return () => {
            onCancelToken?.(QueryContext.getAllActiveClientsForProviders);
        };
    }, []);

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
        clientsInfo,
        filteredSearch,
        filteredClient,
        filteredStatus,
        renderFilters,
    };
};
