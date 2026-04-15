import _ from 'lodash';
import React, { useContext, useEffect, useMemo, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { CatalogController } from 'services/catalog.controller';
import { onCancelGetAllIntegrationProviderFields } from 'services/catalog.use-cases';
import { ConnectionController } from 'services/connection.controller';
import { onCancelGetProviderIntegrations } from 'services/connection.use-cases';
import { consoleLog } from 'services/console-log.helper';
import { useNavigation } from 'services/navigation.helper';
import {
    AccessType,
    ButtonIconPosition,
    DynamicFieldType,
    ElementIteration,
    FieldValidationType,
    FormComponentPropsRef,
    GetProviderIntegrationsRequest,
    GetProviderIntegrationsResponse,
    IFormField,
    IntegrationConnectionData,
    IntegrationProviderFieldData,
    IntegrationProviderFieldRequest,
    IntegrationProviderFieldResponse,
    NavigationPage,
    PermissionType,
    ProviderIntegrationRequest,
    ProviderIntegrationsData,
    ProviderItemData,
    ResponseCodeDB,
    ToastActionId,
    TypeFormField,
    TypeLoading,
} from 'shared-types';
import { useActivePermission } from 'ui_components/active-permission.hook';
import { useAlertConfirmHook } from 'ui_components/alert-confirm.hook';
import { ButtonComponent } from 'ui_components/button.component';
import { DictionaryContext } from 'ui_components/dictionary.provider';
import { FormComponent } from 'ui_components/form.component';
import { mapFieldConfig } from 'ui_components/form.helper';
import { useLoadingData } from 'ui_components/loading-data.hook';
import { colors } from 'ui_components/resources.util';
import { ToastContext } from 'ui_components/toast.provider';

enum Field {
    connectionName = 'nameConnection',
    servers = 'environment',
}

enum FieldSetCode {
    general = 'GENERAL',
    serve = 'SERVE',
    credential = 'CREDENTIAL',
}

enum ServersEnvironment {
    production = '1',
    sandbox = '0',
}

const toastId = ToastActionId.integrations;

export const useIntegrationCreateUpdateHook = () => {
    const { state = {} } = useLocation();

    const integration: ProviderItemData = state?.integration;
    const connection: IntegrationConnectionData = state?.connection;
    const client: ElementIteration = state?.client;

    const { goBack } = useNavigation();

    const { getLabelLanguage } = useContext(DictionaryContext);

    const { hideToast, showToast } = useContext(ToastContext);

    const { hasAccessPermission } = useActivePermission();

    const {
        textGoBack,
        submitButtonCreate,
        serverUrlLabel,
        serverUrlPlaceholder,
        serverUrlHint,
        connectionNameLabel,
        connectionNamePlaceholder,
        connectionNameHint,
        generalFieldSetLabel,
        serverFieldSetLabel,
        credentialFieldSetLabel,
    } = getLabelLanguage('administration.systemSetup.integrations.integrationForm');

    const integrationProviderFieldData = useLoadingData<IntegrationProviderFieldResponse, IntegrationProviderFieldData>({
        dataKey: 'data',
    });
    const providerIntegrationData = useLoadingData<GetProviderIntegrationsResponse, ProviderIntegrationsData>({
        dataKey: 'data',
    });
    const configProviderIntegration = useLoadingData();
    const loadingData = useLoadingData();

    const [fields, setFields] = useState<IFormField[]>([
        {
            field: Field.connectionName,
            label: connectionNameLabel,
            placeholder: connectionNamePlaceholder,
            type: TypeFormField.input,
            value: '',
            hint: connectionNameHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: true,
            config: {
                input: {
                    maxLength: 64,
                    minLength: 2,
                },
            },
            fieldset: { code: FieldSetCode.general, name: generalFieldSetLabel },
        },
        {
            field: Field.servers,
            label: serverUrlLabel,
            placeholder: serverUrlPlaceholder,
            type: TypeFormField.dropdown,
            value: null,
            hint: serverUrlHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: true,
            config: {
                dropdown: {
                    enableFilter: true,
                },
            },
            extraData: {
                data: [
                    { code: ServersEnvironment.production, name: 'Production' },
                    { code: ServersEnvironment.sandbox, name: 'Sandbox' },
                ],
            },
            fieldset: { code: FieldSetCode.serve, name: serverFieldSetLabel },
        },
    ]);
    const formRef = useRef<FormComponentPropsRef>(null);
    const alert = useAlertConfirmHook();

    const { navigateTo } = useNavigation();

    useEffect(() => {
        if (!integration) {
            navigateTo(NavigationPage.adminIntegrations);
            return;
        }
        onGetData();
        return () => {
            onCancelGetProviderIntegrations();
            onCancelGetAllIntegrationProviderFields();
        };
    }, []);

    const integrationData = useMemo(() => {
        return providerIntegrationData?.dataRef?.current?.data?.idProviderIntegration
            ? { ...providerIntegrationData.dataRef.current.data }
            : null;
    }, [providerIntegrationData?.dataRef?.current?.data?.idProviderIntegration]);

    useEffect(() => {
        fillDataForm();
    }, [integrationData]);

    useEffect(() => {
        onFillAdditionalFields();
    }, [integrationProviderFieldData?.dataRef?.current?.data]);

    const onGetData = async (enableLoading = true, typeLoading: TypeLoading = TypeLoading.find) => {
        loadingData.onChangeLoading(true, typeLoading, enableLoading);
        await onGetAllIntegrationProviderFields();
        await onGetProviderIntegrations();
        loadingData.onChangeLoading(false, typeLoading, enableLoading);
    };

    const onFillAdditionalFields = () => {
        if (integrationProviderFieldData.existDataList()) {
            let auxFields = [...fields];
            const additionalFields = mapFieldConfig(integrationProviderFieldData.getDataList());
            const aux: any = additionalFields.map((field) => ({
                ...field,
                active: true,
                fieldset: { code: FieldSetCode.credential, name: credentialFieldSetLabel },
            }));
            auxFields = auxFields.concat(aux);
            setFields(auxFields);
        }
    };

    const onGetAllIntegrationProviderFields = async (enableLoading = true, typeLoading: TypeLoading = TypeLoading.find) => {
        integrationProviderFieldData.onChangeLoading(true, typeLoading, enableLoading);
        const body: IntegrationProviderFieldRequest = {
            idProvider: integration?.idProvider,
            type: DynamicFieldType.integration,
        };
        const result = await CatalogController.getAllIntegrationProviderFields(body);
        consoleLog('onGetAllIntegrationProviderFields', result, body);
        integrationProviderFieldData.setData(result);
        integrationProviderFieldData.onChangeLoading(false, typeLoading, enableLoading);
    };

    const fillDataForm = () => {
        if (!integrationData?.idProviderIntegration) return null;
        const auxFields = [...fields];
        let cloneData = _.cloneDeep(integrationData);
        if (cloneData?.credentials?.length) {
            Object.assign(cloneData, _.fromPairs(cloneData.credentials.map(({ key, value }) => [key, value])));
        }
        let multiselectValues = [];
        auxFields.forEach((field) => {
            let value: any;
            let auxValue: any;
            switch (field.type) {
                case TypeFormField.dropdown:
                    auxValue = cloneData[field.field];
                    if (field.field === Field.servers) {
                        auxValue = cloneData[field.field] ? ServersEnvironment.production : ServersEnvironment.sandbox;
                    }
                    value = field.extraData?.data?.find((item) => item?.code === auxValue);
                    break;
                case TypeFormField.checkBox:
                    value = cloneData[field.field] ? field.extraData?.data ?? [] : [];
                    break;
                case TypeFormField.multiselect:
                    multiselectValues = cloneData?.[field.field]?.split?.(',') ?? [];
                    value = field.extraData?.data?.filter((item) => multiselectValues.some((mv) => mv === item?.code)) ?? [];
                    break;
                default:
                    value = cloneData[field.field];
            }
            field.value = value;
            field.valid = Array.isArray(value) ? value.length > 0 : Boolean(value?.code ?? value);
            field.dirty = field.valid;
        });
        setFields(auxFields);
    };

    const onGetProviderIntegrations = async (enableLoading = true, typeLoading: TypeLoading = TypeLoading.find) => {
        if (!connection) return;
        providerIntegrationData.onChangeLoading(true, typeLoading, enableLoading);
        const body: GetProviderIntegrationsRequest = {
            idExternalEnterprise: client?.code,
            idProviderIntegration: connection?.idProviderIntegration,
        };
        const result = await ConnectionController.getProviderIntegrations(body);
        consoleLog('onGetProviderIntegrations', result, body);
        providerIntegrationData.setData(result);
        providerIntegrationData.onChangeLoading(false, typeLoading, enableLoading);
    };

    const onChangeField = (data: IFormField[]) => {
        setFields([...data]);
    };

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
                    onPressButton={goBack}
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

    const getCredentialsRequest = () => {
        return [...fields]
            .filter((field) => field.fieldset.code === FieldSetCode.credential)
            .map((field) => {
                let credential = {
                    key: field.field,
                    name: field.label,
                    value: null,
                    type: field.type,
                };
                switch (field.type) {
                    case TypeFormField.dropdown:
                        credential.value = field?.value?.code;
                        break;
                    case TypeFormField.checkBox:
                        credential.value = field?.value?.length > 0;
                        break;
                    case TypeFormField.multiselect:
                        credential.value = field?.value?.length > 0 ? field?.value.map((i) => i.code).join(',') : [];
                        break;
                    default:
                        credential.value = field?.value;
                        break;
                }
                return credential;
            });
    };

    const handlerSubmit = async () => {
        const data = formRef?.current?.onPressSubmit?.();
        hideToast(toastId);
        if (data?.valid) {
            configProviderIntegration.onChangeLoading(true);
            const body: ProviderIntegrationRequest = {
                nameConnection: data?.data[Field.connectionName],
                idProviderIntegration: connection?.idProviderIntegration ?? null,
                idProvider: integration?.idProvider,
                credentials: getCredentialsRequest(),
                [Field.servers]: Number(data?.data[Field.servers]?.code),
                idExternalEnterprise: client?.code,
            };
            const result = await ConnectionController.configProviderIntegration(body);
            configProviderIntegration.setData(result);
            consoleLog('handlerSubmit', result, body);
            const success = result.status === ResponseCodeDB.success;
            if (success) {
                goBack();
            }
            configProviderIntegration.onChangeLoading(false);
            showToast({
                id: toastId,
                title: 'Integrations Config',
                subtitle: result?.message,
                resultCode: result?.status,
            });
        }
    };

    const renderEndContent = useMemo(() => {
        const hasPermission = hasAccessPermission(
            PermissionType.resource,
            NavigationPage.adminIntegrations,
            AccessType.create
        );
        return (
            <div className="grid m-0 align-items-center justify-content-end">
                {hasPermission && (
                    <ButtonComponent
                        textButton={submitButtonCreate}
                        rounded={false}
                        onPressButton={handlerSubmit}
                        iconPos={ButtonIconPosition.right}
                        className="btn-secondary btn-icon"
                        container={{
                            borderRadius: 5,
                            height: 'max-content',
                        }}
                        loading={configProviderIntegration?.loadingsRef?.current?.find}
                    />
                )}
            </div>
        );
    }, [fields, configProviderIntegration?.loadingsRef?.current?.find]);

    const renderForm = useMemo(() => {
        return (
            <div className="grid m-0">
                <div className="col-12">
                    <h2 className="m-0">{integration?.name}</h2>
                </div>
                <div className="col-12">
                    <FormComponent
                        ref={formRef}
                        fields={fields}
                        handlerSubmitText={submitButtonCreate}
                        onChangeField={onChangeField}
                        renderBottomSubmitForm={() => <></>}
                        loadingView={
                            loadingData?.loadingsRef?.current?.find
                        }
                        containerStyle={{
                            backgroundColor: colors.white,
                        }}
                        handlerSubmitContainer={{ display: 'flex', justifyContent: 'end', maxWidth: 'none' }}
                        handlerSubmitColClassnames="col-12 sm:col-2 p-0"
                    />
                </div>
            </div>
        );
    }, [
        fields,
        loadingData?.loadingsRef?.current?.find
    ]);

    return {
        renderForm,
        renderStartContent,
        renderEndContent,
        alert,
    };
};
