import React, { useContext, useEffect, useMemo, useRef, useState } from 'react';
import { onCancelToken } from 'services/call-api.helper';
import { consoleLog } from 'services/console-log.helper';
import { roundTo2Decimals } from 'services/currency.helper';
import { JournalController } from 'services/journal.controller';
import { SecurityController } from 'services/security.controller';
import {
    AccessType,
    AccountListResponse,
    AlertAction,
    ButtonIconPosition,
    ElementIteration,
    FieldValidationType,
    GenericResponse,
    IconFamily,
    IFormField,
    InsertJournalDetailData,
    JournalDataTableValue,
    JournalDetailData,
    JournalDetailsPageProps,
    LocationJournalData,
    LocationsJournalResponse,
    NavigationPage,
    PaletteColors,
    PermissionType,
    QueryContext,
    ResponseCodeDB,
    ToastActionId,
    TypeFormField,
    TypeLoading,
    UUID,
} from 'shared-types';
import { useActivePermission } from 'ui_components/active-permission.hook';
import { useAlertConfirmHook } from 'ui_components/alert-confirm.hook';
import { ButtonComponent } from 'ui_components/button.component';
import { DataTableEditableComponent } from 'ui_components/data-table-editable.component';
import { formatDate, stringToDate } from 'ui_components/date-format.helper';
import { DictionaryContext } from 'ui_components/dictionary.provider';
import { FormComponent } from 'ui_components/form.component';
import { getIndexField } from 'ui_components/get-index-field.helper';
import { IconComponent } from 'ui_components/icon.component';
import { useLoadingData } from 'ui_components/loading-data.hook';
import { LoadingComponent } from 'ui_components/loading.component';
import { colors } from 'ui_components/resources.util';
import { ToastContext } from 'ui_components/toast.provider';

enum Field {
    month = 'jeDate',
    description = 'description',
    book = 'idBook',
    date = 'date',
    location = 'location',
    client = 'clientName',
}

interface Details {
    isLoading: boolean;
    errMess: any;
    data: JournalDetailData[];
}

const toastId = ToastActionId.journal;

const getDetailsTableValue = (data: JournalDetailData[] = []): JournalDataTableValue[] => {
    const newData = data
        ? data.map((item) => ({
            id: item?.idJournalDetail,
            idJournalDetail: item?.idJournalDetail,
            account: item?.accountL2Name
                ? {
                    code: item?.idAccount,
                    name: item?.accountL2Name,
                    extraData: {
                        oName: item?.accountOName,
                        l0Name: item?.accountL0Name,
                        l1Name: item?.accountL1Name,
                    },
                }
                : null,
            debit: Number(item?.debit || 0.0),
            credit: Number(item?.credit || 0.0),
            location: item?.idLocation
                ? {
                    code: item?.idLocation,
                    name: item?.nameLocation,
                    practiceName: item?.practiceName,
                }
                : null,
            vendor:
                item?.idVendor && item?.idVendor !== UUID.empty ? { code: item?.idVendor, name: item?.nameVendor } : null,
            txnDescription: item?.txnDescription || '',
            memo: item?.memo || '',
            priority: item?.priority,
        }))
        : [];
    return newData;
};

const getDateFormat = (date: string) => {
    const newDate = stringToDate(date, 'MM/YY');
    const dateString = formatDate(newDate, 'MMM-YYYY');
    return dateString;
};

export const useJournalDetailsHook = (props: JournalDetailsPageProps) => {
    const { journal, setJournal } = props;
    const { getLabelLanguage } = useContext(DictionaryContext);

    const {
        descriptionLabel,
        descriptionHint,
        monthLabel,
        bookLabel,
        clientLabel,
        locationLabel,
        locationPlaceholder,
        textGoBack,
    } = getLabelLanguage('journal.journalDetails');

    const { hideToast, showToast } = useContext(ToastContext);

    const { hasAccessPermission } = useActivePermission();

    const [fields, setFields] = useState<IFormField[]>([
        {
            field: Field.client,
            label: clientLabel,
            type: TypeFormField.input,
            value: '',
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: false,
            active: true,
            disabled: true,
            config: {
                sizes: {
                    xs: 12,
                    sm: 6,
                    md: 4,
                    lg: 4,
                    xl: 4,
                    xxl: 4,
                    xxxl: 4,
                },
            },
        },
        {
            field: Field.book,
            label: bookLabel,
            type: TypeFormField.input,
            value: journal?.nameBook,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: false,
            active: true,
            disabled: true,
            config: {
                sizes: {
                    xs: 12,
                    sm: 6,
                    md: 4,
                    lg: 4,
                    xl: 4,
                    xxl: 4,
                    xxxl: 4,
                },
            },
        },
        {
            field: Field.month,
            label: monthLabel,
            type: TypeFormField.input,
            value: getDateFormat(journal?.[Field.month]),
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: false,
            active: true,
            disabled: true,
            config: {
                sizes: {
                    xs: 12,
                    sm: 6,
                    md: 4,
                    lg: 4,
                    xl: 4,
                    xxl: 4,
                    xxxl: 4,
                },
            },
        },
        {
            field: Field.description,
            label: descriptionLabel,
            type: TypeFormField.input,
            value: journal?.description,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: false,
            active: true,
            disabled: true,
            config: {
                sizes: {
                    xs: 12,
                    sm: 6,
                    md: 6,
                    lg: 6,
                    xl: 6,
                    xxl: 6,
                    xxxl: 6,
                },
            },
        },
        {
            field: Field.location,
            label: locationLabel,
            placeholder: locationPlaceholder,
            type: TypeFormField.dropdown,
            value: null,
            hint: descriptionHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: false,
            active: true,
            config: {
                dropdown: {
                    enableFilter: true,
                },
                sizes: {
                    xs: 12,
                    sm: 6,
                    md: 6,
                    lg: 6,
                    xl: 6,
                    xxl: 6,
                    xxxl: 6,
                },
            },
        },
    ]);
    const locations = useLoadingData<LocationsJournalResponse, LocationJournalData>({ dataKey: 'data' });
    const accounts = useLoadingData<ElementIteration>();
    const [details, setDetails] = useState<Details>({
        isLoading: true,
        errMess: null,
        data: [],
    });
    const [detailsData, setDetailsData] = useState<JournalDataTableValue[]>([]);
    const [activeIndex, setActiveIndex] = useState(0);
    const saveDetails = useLoadingData();
    const formRef = useRef();

    useEffect(() => {
        onGetAllLocationsJournal();
        onGetJournalDetails();
        onGetAllAccounts();
        return () => {
            onCancelToken([
                QueryContext.getAllLocationsJournalFlow,
                QueryContext.getJournalById,
                QueryContext.getAllAccounts
            ])
        };
    }, []);

    useEffect(() => {
        onFillDataDropdownLocations();
    }, [locations?.dataRef?.current?.data]);

    const onGetJournalDetails = async () => {
        setDetails({
            isLoading: true,
            errMess: null,
            data: [],
        });
        const result = await JournalController.getJournalById({
            idJournalHeader: journal?.idJournalHeader,
        });
        consoleLog('onGetJournalDetails', result);
        setDetails({
            isLoading: false,
            errMess: null,
            data: result.data,
        });
        setDetailsData(getDetailsTableValue(result.data));
    };

    const onGetAllLocationsJournal = async (enableLoading = true, typeLoading: TypeLoading = TypeLoading.find) => {
        locations.onChangeLoading(true, typeLoading, enableLoading);
        const result = await SecurityController.getAllLocationsJournalFlow({
            idExternalEnterprise: journal?.idExternalEnterprise,
        });
        consoleLog('onGetAllLocationsJournal', result);
        locations.setData(result);
        onFillDataDropdownLocations();
        locations.onChangeLoading(false, typeLoading, enableLoading);
    };

    const onGetAllAccounts = async (enableLoading = true, typeLoading: TypeLoading = TypeLoading.find) => {
        accounts.onChangeLoading(true, typeLoading, enableLoading);
        const result: AccountListResponse = await JournalController.getAllAccounts({
            idExternalEnterprise: journal?.idExternalEnterprise,
        });
        consoleLog('onGetAllAccounts', result);
        const items = result.data
            ? result.data.map((item) => ({
                code: item?.idAccount,
                name: item?.l2Name,
                extraData: {
                    oName: item?.oName,
                    l0Name: item?.l0Name,
                    l1Name: item?.l1Name,
                },
            }))
            : [];
        accounts.setData(items);

        accounts.onChangeLoading(false, typeLoading, enableLoading);
    };

    const onFillDataDropdownLocations = () => {
        let firstItem = { code: UUID.empty, name: 'All' };
        let clientName = '';
        let locationItems = [];
        if (locations.existDataList()) {
            locationItems = locations.getDataList().map((item) => ({
                code: item.idLocation,
                name: item.locationName,
                practiceName: item.practiceName,
            }));
            clientName = locations.getDataList()[0]?.clientName;
        }
        locationItems = [firstItem, ...locationItems];
        const auxFields = [...fields];
        const indexLocation = getIndexField(auxFields, Field.location);
        const indexClient = getIndexField(auxFields, Field.client);
        auxFields[indexLocation].extraData = { data: locationItems };
        auxFields[indexClient].value = clientName;
        setFields(auxFields);
    };

    const onChangeField = (data: IFormField[]) => {
        setFields([...data]);
    };

    const renderForm = useMemo(() => {
        const indexLocation = getIndexField(fields, Field.location);
        return (
            <div className="flex flex-column w-full">
                <FormComponent
                    ref={formRef}
                    fields={fields}
                    className="w-full"
                    renderBottomSubmitForm={() => <></>}
                    onChangeField={onChangeField}
                    loading={false}
                />
                {fields[indexLocation]?.value?.code === UUID.empty && (
                    <div className="w-full flex justify-content-end">
                        <span style={{ color: colors.warning, fontSize: 11 }}>
                            By choosing Location, all records entered in the table will have this option selected.
                        </span>
                    </div>
                )}
            </div>
        );
    }, [fields]);

    const onChangeDetails = (value) => {
        setDetailsData(value);
    };

    const renderDataTable = useMemo(() => {
        const indexLocation = getIndexField(fields, Field.location);
        if (details?.isLoading) {
            return <LoadingComponent display={details?.isLoading} />;
        }
        return (
            <DataTableEditableComponent
                onChangeValue={onChangeDetails}
                value={detailsData}
                selectedLocation={fields[indexLocation]?.value}
                locationsOptions={fields[indexLocation]?.extraData?.data}
                accountsOptions={(accounts?.data as any) || []}
                loading={details?.isLoading || saveDetails?.loadingsRef?.current?.find}
                journal={journal}
            />
        );
    }, [journal, fields, details?.isLoading, accounts?.data, saveDetails?.loadingsRef?.current?.find]);

    const renderStartContent = useMemo(() => {
        return (
            <div
                style={{
                    display: 'flex',
                    flexDirection: 'row',
                    alignItems: 'center',
                }}
            >
                <ButtonComponent
                    textButton={textGoBack}
                    rounded={false}
                    onPressButton={() => setJournal(null)}
                    icon="pi pi-arrow-left"
                    iconPos={ButtonIconPosition.left}
                    className="btn-white btn-icon"
                    container={{
                        borderRadius: 5,
                    }}
                />
            </div>
        );
    }, []);

    const getTotal = (data: JournalDataTableValue[]) => {
        const total = data.reduce((acc, item) => {
            acc += item.debit;
            return acc;
        }, 0);
        return roundTo2Decimals(total);
    };

    const validateLocationBalance = (): boolean => {
        let locationBalanced = true;
        const uniqueData = Array.from(new Map(detailsData.map((item) => [item?.location.code, item])).values());
        const locations = uniqueData.map((item) => item?.location);
        locations.forEach((location) => {
            const detailsByLocation = detailsData.filter((detail) => detail?.location?.code === location?.code);
            const totals = detailsByLocation.reduce(
                (acc, item) => {
                    acc.totalDebit += item.debit;
                    acc.totalCredit += item.credit;
                    return acc;
                },
                { totalDebit: 0, totalCredit: 0 }
            );
            consoleLog(`Location ${location?.name} total`, { totals });
            totals.totalCredit = roundTo2Decimals(totals.totalCredit);
            totals.totalDebit = roundTo2Decimals(totals.totalDebit);
            if (totals.totalCredit !== totals.totalDebit) {
                locationBalanced = false;
            }
        });
        return locationBalanced;
    };

    const validateDetails = () => {
        const errors: any = {};
        let credit = 0;
        let debit = 0;
        if (detailsData.some((detail) => !detail.account)) {
            errors.account = 'Account is Required';
            return errors;
        }
        if (detailsData.some((detail) => !detail.location)) {
            errors.location = 'Location is Required';
            return errors;
        }
        if (detailsData.some((detail) => detail.debit <= 0 && detail.credit <= 0)) {
            errors.debit = 'One of the debit or credit values ​​must be greater than 0';
            return errors;
        }
        detailsData.forEach((detail) => {
            credit += detail.credit;
            debit += detail.debit;
        });
        credit = roundTo2Decimals(credit);
        debit = roundTo2Decimals(debit);
        consoleLog('Totals', { credit, debit });
        if (debit !== credit) {
            errors.debit = 'Total Credit and total debit must be equal';
            return errors;
        }
        if (!validateLocationBalance()) {
            errors.debit = "Locations Don't Balance";
            return errors;
        }
        return errors;
    };

    const hasLocationAll = () => {
        return detailsData?.some((item) => item?.location?.code === UUID.empty);
    };

    const handlerSubmit = () => {
        const hasPermission =
            hasAccessPermission(PermissionType.resource, NavigationPage.journal, AccessType.edit) ||
            hasAccessPermission(PermissionType.resource, NavigationPage.journal, AccessType.create);
        if (!hasPermission) {
            return;
        }
        const errors = validateDetails();
        if (Object.keys(errors).length > 0) {
            showToast({
                id: toastId,
                title: 'Save Details',
                subtitle: errors[Object.keys(errors)[0]],
                resultCode: ResponseCodeDB.error,
            });
            return;
        }
        if (hasLocationAll()) {
            const tint = colors.secondary as PaletteColors;
            alert.onChangeDisplay(true, {
                title: 'One or more records have Location All, this will create records for all locations',
                message: 'This action cannot be reversed',
                color: tint,
                icon: <IconComponent family={IconFamily.fontAwesome6} name="FaCircleExclamation" color={tint} size={25} />,
                extraData: {
                    colorClassName: 'info',
                },
            });
        } else {
            onSaveJournalDetails();
        }
    };

    const onSaveJournalDetails = async () => {
        hideToast(toastId);
        saveDetails.onChangeLoading(true);
        const body = {
            idJournalHeader: journal?.idJournalHeader,
            total: getTotal(detailsData),
            data: detailsData.map(
                (item, index) =>
                ({
                    idJournalDetail: item.idJournalDetail,
                    idLocation: item?.location?.code,
                    accountL2Name: item?.account?.name,
                    accountOName: item?.account?.extraData?.oName,
                    accountL0Name: item?.account?.extraData?.l0Name,
                    accountL1Name: item?.account?.extraData?.l1Name,
                    idAccount: item?.account?.code,
                    idVendor: item?.vendor?.code || UUID.empty,
                    debit: item?.debit,
                    credit: item?.credit,
                    txnDescription: item?.txnDescription || '-',
                    memo: item?.memo || '-',
                    priority: index + 1,
                    nameLocation: item.location?.name,
                    practiceName: item.location?.practiceName,
                    nameVendor: item?.vendor?.name || '-',
                } as InsertJournalDetailData)
            ),
        };
        let result: GenericResponse = undefined;
        result = await JournalController.insertJournalDetail(body);
        consoleLog('handlerSubmit', result, body);
        saveDetails.setData(result);
        const success = result.status === ResponseCodeDB.success;
        if (success) {
            onGetJournalDetails();
        }
        saveDetails.onChangeLoading(false);
        showToast({
            id: toastId,
            title: 'Save Details',
            subtitle: result?.message,
            resultCode: result?.status,
        });
    };

    const renderHeader = useMemo(() => {
        const hasPermission =
            hasAccessPermission(PermissionType.resource, NavigationPage.journal, AccessType.edit) ||
            hasAccessPermission(PermissionType.resource, NavigationPage.journal, AccessType.create);
        return (
            <div className="flex justify-content-between align-items-center">
                <h3>Details</h3>
                <ButtonComponent
                    textButton="Save"
                    rounded={false}
                    onPressButton={() => handlerSubmit()}
                    container={{
                        borderRadius: 5,
                    }}
                    loading={saveDetails?.loadingsRef?.current?.find}
                    disable={!hasPermission}
                />
            </div>
        );
    }, [detailsData, saveDetails?.loadingsRef?.current?.find]);

    const onSave = (action?: AlertAction) => {
        if (action === AlertAction.confirm) {
            onSaveJournalDetails();
        }
    };

    const alert = useAlertConfirmHook({
        onClose: onSave,
    });

    const onTabChange = (e) => {
        setActiveIndex(e.index);
    };

    return {
        renderForm,
        renderDataTable,
        renderStartContent,
        renderHeader,
        alert,
        activeIndex,
        onTabChange,
    };
};
