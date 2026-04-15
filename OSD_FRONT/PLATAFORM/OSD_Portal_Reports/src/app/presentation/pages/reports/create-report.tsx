import { Checkbox } from 'primereact/checkbox';
import React, { useContext, useEffect, useRef, useState } from 'react';
import { CatalogController } from 'services/catalog.controller';
import { onCancelGetCatalogData, onCancelGetCatalogDataLevel2 } from 'services/catalog.use-cases';
import { consoleLog } from 'services/console-log.helper';
import { JournalController } from 'services/journal.controller';
import { SecurityController } from 'services/security.controller';
import {
    BookNameRequest,
    BookNamesListData,
    BookNamesListResponse,
    CalendarViewType,
    CatalogData,
    CatalogDataResponse,
    CatalogKey,
    FieldValidationType,
    FormComponentPropsRef,
    FormResult,
    IFormField,
    LocationFilterRequest,
    LocationsFilterResponse,
    ReportsTemplatesListData,
    ResponseCodeDB,
    TypeFormField,
    TypeLoading
} from 'shared-types';
import { DictionaryContext } from 'ui_components/dictionary.provider';
import { FormComponent } from 'ui_components/form.component';
import { getIndexField } from 'ui_components/get-index-field.helper';
import { useLoadingData } from 'ui_components/loading-data.hook';
import { ReportField } from '.';

interface CreateReportFormProps {
    loading?: boolean;
    handlerSubmit: (data: FormResult) => void;
    itemSelected: ReportsTemplatesListData;
}

export const CreateReportForm = ({ handlerSubmit, loading, itemSelected }: CreateReportFormProps) => {

    const {
        getLabelLanguage
    } = useContext(DictionaryContext)

    const {
        bookLabel,
        bookPlaceholder,
        bookHint,
        groupsLabel,
        groupsPlaceholder,
        groupsHint,
        monthLabel,
        monthPlaceholder,
        monthHint,
        optionsLabel,
        optionsPlaceholder,
        optionsHint,
        typesLabel,
        typesPlaceholder,
        typesHint,
        locationLabel,
        locationPlaceholder,
        locationHint,
        filterReportLabel,
        filterReportPlaceholder,
        filterReportHint,
        submitButtonCreate
    } = getLabelLanguage('reports.reports')

    const books = useLoadingData<BookNamesListResponse, BookNamesListData>({ dataKey: 'data' })
    const filterOptions = useLoadingData<CatalogDataResponse, CatalogData>({ dataKey: 'data' })
    const filterLocations = useLoadingData<LocationsFilterResponse, any>({ dataKey: 'data' })
    const formRef = useRef<FormComponentPropsRef>(null)

    const [fields, setFields] = useState<IFormField[]>([
        {
            field: ReportField.book,
            label: bookLabel,
            placeholder: bookPlaceholder,
            type: TypeFormField.multiselect,
            value: [],
            hint: bookHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: true,
            config: {
                multiselect: {
                    enableFilter: true,
                }
            }
        },
        {
            field: ReportField.filter,
            label: filterReportLabel,
            placeholder: filterReportPlaceholder,
            type: TypeFormField.dropdown,
            value: null,
            hint: filterReportHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: true,
            config: {
                dropdown: {
                    enableFilter: true,
                }
            }
        },
        {
            field: ReportField.group,
            label: groupsLabel,
            placeholder: groupsPlaceholder,
            type: TypeFormField.multiselect,
            value: [],
            hint: groupsHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: false,
            active: false,
            config: {
                multiselect: {
                    enableFilter: true,
                }
            }
        },
        {
            field: ReportField.type,
            label: typesLabel,
            placeholder: typesPlaceholder,
            type: TypeFormField.multiselect,
            value: [],
            hint: typesHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: false,
            config: {
                multiselect: {
                    enableFilter: true,
                }
            }
        },
        {
            field: ReportField.locations,
            label: locationLabel,
            placeholder: locationPlaceholder,
            type: TypeFormField.multiselect,
            value: [],
            hint: locationHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: false,
            config: {
                multiselect: {
                    enableFilter: true
                }
            }
        },
        {
            field: ReportField.month,
            label: monthLabel,
            placeholder: monthPlaceholder,
            type: TypeFormField.calendar,
            value: '',
            hint: monthHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: true,
            config: {
                calendar: {
                    view: CalendarViewType.month,
                    dateFormat: "mm/yy"
                }
            }
        },
        {
            field: ReportField.options,
            label: optionsLabel,
            placeholder: optionsPlaceholder,
            type: TypeFormField.checkBox,
            value: [],
            hint: optionsHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: true,
            config: {
                radio: {
                    multipleCheckBox: true
                }
            },
            extraData: {
                data: [
                    {
                        code: 'CONSOLIDATE_SHEET',
                        name: 'Consolidated Sheet'
                    },
                    {
                        code: 'INDIVIDUAL_SHEET',
                        name: 'Individual Sheets'
                    },
                    {
                        code: 'INCLUDE_CORPORATE',
                        name: 'Include Corporate'
                    }
                ]
            },
        }
    ])

    const [allowInactive, setAllowInactive] = useState(false);

    useEffect(() => {
        onGetBooks();
        onGetFilters();
        return () => {
            onCancelGetCatalogData?.()
            onCancelGetCatalogDataLevel2?.()
        }
    }, [])

    useEffect(() => {
        onFillDataDropdown()
    }, [
        books?.dataRef?.current?.data,
        filterOptions?.dataRef?.current?.data,
        filterLocations?.dataRef?.current?.data,
        allowInactive
    ])

    useEffect(() => {
        const auxFields = [...fields]
        const indexFilter = getIndexField(auxFields, ReportField.filter);
        const indexGroups = getIndexField(auxFields, ReportField.group);
        const indexTypes = getIndexField(auxFields, ReportField.type);
        const indexLocations = getIndexField(auxFields, ReportField.locations);
        if (auxFields[indexFilter]?.value?.code === 'FND-001') {
            auxFields[indexGroups].active = true;
            auxFields[indexTypes].active = false;
            auxFields[indexLocations].active = false;
        }
        if (auxFields[indexFilter]?.value?.code === 'FND-002') {
            auxFields[indexGroups].active = false;
            auxFields[indexTypes].active = false;
            auxFields[indexLocations].active = true;
            auxFields[indexLocations].disabled = !itemSelected?.idExternalEnterprise;
        }
        if (auxFields[indexFilter]?.value?.code === 'FND-003') {
            auxFields[indexGroups].active = false;
            auxFields[indexTypes].active = true;
            auxFields[indexLocations].active = false;
        }
        auxFields[indexLocations].value = [];
        auxFields[indexGroups].value = [];
        auxFields[indexTypes].value = [];
        onGetFilterLocations(auxFields[indexFilter]?.value?.code)
        setFields(auxFields);
    }, [fields[getIndexField(fields, ReportField.filter)]?.value, itemSelected?.idExternalEnterprise])

    useEffect(() => {
        const auxFields = [...fields]
        const indexGroups = getIndexField(auxFields, ReportField.group);
        const indexTypes = getIndexField(auxFields, ReportField.type);
        const indexLocations = getIndexField(auxFields, ReportField.locations);
        auxFields[indexLocations].value = [];
        auxFields[indexGroups].value = [];
        auxFields[indexTypes].value = [];
        setFields(auxFields);
    }, [allowInactive])

    const onGetBooks = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        books.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const body: BookNameRequest = {
            idExternalEnterprise: itemSelected?.idExternalEnterprise
        }
        const result = await JournalController.getJournalsBookName(body)
        consoleLog('onGetBooks', result, body)
        if (result?.status === ResponseCodeDB.success) books.onChangePage(true)
        books.setData(result)
        books.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
    }

    const onGetFilters = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        filterOptions.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const result = await CatalogController.getCatalogDataLevel2({
            name: CatalogKey.filterReport
        })
        consoleLog('onGetFilters', result)
        filterOptions.setData(result)
        filterOptions.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
    }

    const onGetFilterLocations = async (filter: string) => {
        if (!itemSelected?.idExternalEnterprise) return null
        filterLocations.onChangeLoading(
            true
        )
        const body: LocationFilterRequest = {
            filter,
            idExternalEnterprise: itemSelected?.idExternalEnterprise
        }
        const result = await SecurityController.getReportLocationFilter(body);
        consoleLog('onGetFilterLocations', result, body)
        filterLocations.setData(result)
        filterLocations.onChangeLoading(
            false
        )
    }

    const onFillDataDropdown = () => {
        let bookItems = [];
        let filterItems = [];
        let groupsItems = [];
        let typesItems = [];
        let locationItems = [];
        const auxFields = [...fields]
        const indexBook = getIndexField(auxFields, ReportField.book)
        const indexFilter = getIndexField(auxFields, ReportField.filter)
        const indexGroup = getIndexField(auxFields, ReportField.group)
        const indexType = getIndexField(auxFields, ReportField.type)
        const indexLocations = getIndexField(auxFields, ReportField.locations)

        if (books.existDataList()) {
            bookItems = books.getDataList().map(item => ({
                code: item.name,
                name: item.codeName
            }))
        }
        if (filterOptions.existDataList()) {
            filterItems = filterOptions.getDataList().map(item => ({
                code: item.code,
                name: item.value
            }))
        }
        if (filterLocations.existDataList() && auxFields[indexFilter]?.value?.code === 'FND-001') {
            groupsItems = filterLocations.getDataList();
            if (!allowInactive) {
                groupsItems = filterLocations.getDataList().filter(item => item.status);
            }
            groupsItems = groupsItems.map(item => ({
                code: item.group,
                name: item.group
            }))
        }
        if (filterLocations.existDataList() && auxFields[indexFilter]?.value?.code === 'FND-002') {
            locationItems = filterLocations.getDataList();
            if (!allowInactive) {
                locationItems = filterLocations.getDataList().filter(item => item.status);
            }
            locationItems = locationItems.map(item => ({
                code: item.idLocation,
                name: item.name,
                practiceName: item.practiceName
            }))
        }
        if (filterLocations.existDataList() && auxFields[indexFilter]?.value?.code === 'FND-003') {
            typesItems = filterLocations.getDataList();
            if (!allowInactive) {
                typesItems = filterLocations.getDataList().filter(item => item.status);
            }
            typesItems = typesItems.map(item => ({
                code: item.practiceType,
                name: item.practiceType
            }))
        }

        auxFields[indexBook].extraData = { data: bookItems }
        auxFields[indexFilter].extraData = { data: filterItems }
        auxFields[indexGroup].extraData = { data: groupsItems }
        auxFields[indexType].extraData = { data: typesItems }
        auxFields[indexLocations].extraData = { data: locationItems }
        setFields(auxFields)
    }

    const onChangeField = (data: IFormField[]) => {
        const auxFields = [...data];
        const indexBook = getIndexField(auxFields, ReportField.book);
        let books = auxFields[indexBook].value;
        if (books.some(item => item.code?.toUpperCase() === 'ACCRUAL') && books.some(item => item.code?.toUpperCase() === 'CASH')) {
            books = books.filter(item => item.code?.toUpperCase() !== 'CASH');
            auxFields[indexBook].value = books;
        }
        setFields([...auxFields])
    }

    const renderTopFieldComponent = (formField: IFormField) => {
        let header = undefined
        if (formField.field === ReportField.locations || formField.field === ReportField.group || formField.field === ReportField.type) {
            return (
                <div className="flex" style={{ position: "absolute", top: 10, right: 10 }}>
                    <Checkbox inputId="allowInactive" onChange={e => setAllowInactive(e.checked)} checked={allowInactive} disabled={loading} />
                    <label style={{ fontSize: 10 }} htmlFor="allowInactive" className="ml-2">Allow Inactive</label>
                </div>
            );
        }
        return header
    }

    return (
        <FormComponent
            ref={formRef}
            fields={fields}
            handlerSubmitText={submitButtonCreate}
            containerStyle={{
                padding: '10%'
            }}
            handlerSubmit={(data) => handlerSubmit(data)}
            onChangeField={onChangeField}
            loading={loading}
            renderTopFieldComponent={renderTopFieldComponent}
            loadingView={books?.loadingsRef?.current?.find || filterOptions?.loadingsRef?.current?.find}
        />
    )
}
