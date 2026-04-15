import { consoleLog, SecurityController } from "library-generic";
import { useEffect, useState } from "react";
import {
    ClientRelatedReportData,
    ClientRelatedReportResponse,
    FieldValidationType,
    IFormField,
    IntegrationConfigFilterComponentProps,
    TypeFormField,
    TypeLoading,
    UserProfileType
} from "shared-types";
import { getIndexField } from "../../../../application";
import { useActivePermission, useLoadingData } from "../../../hooks";

enum Field {
    location = 'location',
    client = 'client'
}

export const useIntegrationConfigFilterHook = (props: IntegrationConfigFilterComponentProps) => {
    const { locations, onChangeValue } = props;
    const {
        hasPermissionProfile
    } = useActivePermission()

    const [fields, setFields] = useState<IFormField[]>([
        {
            field: Field.client,
            label: "Client",
            placeholder: "Client",
            type: TypeFormField.dropdown,
            value: null,
            hint: "Client is required",
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: hasPermissionProfile(UserProfileType.SPAU),
            config: {
                dropdown: {
                    enableFilter: true,
                }
            },
            extraData: {
                data: []
            }
        },
        {
            field: Field.location,
            label: "Location",
            placeholder: "Location",
            type: TypeFormField.dropdown,
            value: null,
            hint: "Location is required",
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: true,
            config: {
                dropdown: {
                    enableFilter: true,
                }
            },
            extraData: {
                data: []
            }
        }
    ]);
    const clients = useLoadingData<ClientRelatedReportResponse, ClientRelatedReportData>({ dataKey: 'data' })

    useEffect(() => {
        onGetAllClientsByUser()
    }, [])


    useEffect(() => {
        onFillData()
    }, [
        locations?.dataRef?.current?.data,
        clients?.dataRef?.current?.data
    ])

    const onGetAllClientsByUser = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        clients.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const result = await SecurityController.getAllClientsByUser()
        consoleLog('onGetAllClientsByUser', result)
        clients.setData(result)
        clients.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
    }

    const onFillData = () => {
        let locationItems = []
        let clientItems = []
        if (locations.existDataList()) {
            locationItems = locations.getDataList().map(item => ({
                code: item.idLocation,
                name: item.name
            }));
        }
        if (clients.existDataList()) {
            clientItems = clients.getDataList().map(item => ({
                code: item.idExternalEnterprise,
                name: item.name
            }));
        }
        const auxFields = [...fields]
        const indexLocation = getIndexField(auxFields, Field.location) as number
        const indexClient = getIndexField(auxFields, Field.client) as number
        auxFields[indexLocation].extraData = { data: locationItems }
        auxFields[indexClient].extraData = { data: clientItems }
        setFields(auxFields)
    }

    const onChangeFieldValue = (field: IFormField) => {
        const auxFields = [...fields];
        auxFields.splice(getIndexField(fields, field.field) as number, 1, field);
        setFields(auxFields)
        let filter = {};
        filter = auxFields.reduce((acc, item) => {
            if (item?.value) {
                acc[item.field] = {
                    code: item?.value?.code,
                    name: item?.value?.name
                }
            } else {
                acc[item.field] = null
            }
            return acc;
        }, {});
        onChangeValue?.(filter)
    }

    return {
        fields,
        onChangeFieldValue
    }
}