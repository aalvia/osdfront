import React, { useContext, useEffect, useMemo, useRef, useState } from 'react';
import { onCancelToken } from 'services/call-api.helper';
import { consoleLog } from 'services/console-log.helper';
import { JournalController } from 'services/journal.controller';
import {
    CalendarViewType,
    ClientPrefixData,
    ClientPrefixResponse,
    ElementIteration,
    FieldValidationType,
    FormComponentPropsRef,
    IFormField,
    QueryContext,
    TypeFormField,
    TypeLoading,
    UserProfileType,
} from 'shared-types';
import { useActivePermission } from 'ui_components/active-permission.hook';
import { DictionaryContext } from 'ui_components/dictionary.provider';
import { FormComponent } from 'ui_components/form.component';
import { getIndexField } from 'ui_components/get-index-field.helper';
import { useLoadingData } from 'ui_components/loading-data.hook';
import { JournalFilter } from '..';
import { getMinAndMaxDate } from 'ui_components/date-format.helper';

export const useJournalFiltersHook = () => {
    const { hasPermissionProfile } = useActivePermission();

    const { getLabelLanguage } = useContext(DictionaryContext);

    const { filterYearPlaceholder, filterClientPlaceholder } = getLabelLanguage('journal.journal');

    const clientsData = useLoadingData<ClientPrefixResponse, ClientPrefixData>({ dataKey: 'data' });

    const formFilterRef = useRef<FormComponentPropsRef>(null);

    const { minDate, maxDate } = getMinAndMaxDate();

    const [filters, setFilters] = useState<IFormField[]>([
        {
            field: JournalFilter.year,
            label: '',
            placeholder: filterYearPlaceholder,
            type: TypeFormField.calendar,
            value: null,
            hint: '',
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: true,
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
                calendar: {
                    view: CalendarViewType.year,
                    minDate,
                    maxDate,
                    showIcon: false,
                    showButtonBar: true,
                },
            },
        },
        {
            field: JournalFilter.client,
            placeholder: filterClientPlaceholder,
            type: TypeFormField.dropdown,
            value: null,
            hint: '',
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: false,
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
                    enableFilter: true,
                },
            },
            extraData: {
                data: [],
            },
        },
    ]);
    const filtersRef = useRef<IFormField[]>([]);
    filtersRef.current = filters;

    const clientItems: ElementIteration[] = useMemo(() => {
        let items = [];
        items = clientsData.existDataList()
            ? clientsData.getDataList().map((item) => ({
                  code: item.idExternalEnterprise,
                  name: item.name,
              }))
            : [];
        return items;
    }, [clientsData?.dataRef?.current?.data]);

    useEffect(() => {
        onGetClientsWithJournal();
        return () => {
            onCancelToken(QueryContext.getClientsWithJournal);
        };
    }, []);

    useEffect(() => {
        onFillFiltersData();
    }, [clientItems]);

    const onGetClientsWithJournal = async (enableLoading = true, typeLoading: TypeLoading = TypeLoading.find) => {
        clientsData.onChangeLoading(true, typeLoading, enableLoading);
        const result = await JournalController.getClientsWithJournal();
        consoleLog('onGetClientsWithJournal', result);
        clientsData.setData(result);
        clientsData.onChangeLoading(false, typeLoading, enableLoading);
    };

    const onChangeFilter = (data: IFormField[]) => {
        setFilters([...data]);
    };

    const onFillFiltersData = () => {
        const auxFilters = [...filtersRef.current];
        const indexType = getIndexField(auxFilters, JournalFilter.client);
        auxFilters[indexType].extraData.data = clientItems;
        setFilters(auxFilters);
    };

    const renderFilters = useMemo(() => {
        return (
            <FormComponent
                ref={formFilterRef}
                fields={filtersRef.current}
                containerStyle={{
                    padding: 0,
                    width: '100%',
                }}
                renderBottomSubmitForm={() => <></>}
                onChangeField={onChangeFilter}
            />
        );
    }, [filtersRef?.current]);

    return {
        filtersRef,
        formFilterRef,
        renderFilters,
    };
};
