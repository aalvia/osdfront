import { consoleLog, JournalController } from 'library-generic';
import React, { useContext, useRef, useState } from 'react';
import {
    AlertDataActions,
    FieldValidationType,
    FormResult,
    GenericResponse,
    IFormField,
    InsertVendorRequest,
    JournalListData,
    ResponseCodeDB,
    ToastActionId,
    TypeFormField
} from 'shared-types';
import { useLoadingData } from '../../../hooks';
import { DictionaryContext, ToastContext } from '../../../providers';
import { FormComponent } from '../../ui';

enum Field {
    name = 'name',
    phone = 'phone',
    address = 'address',
    city = 'city'
}

interface Props {
    alertVendor: AlertDataActions;
    getAllVendors?: () => void;
    journal?: JournalListData
}

const toastId = ToastActionId.journal

export const CreateVendorComponent = ({ alertVendor, journal, getAllVendors }: Props) => {
    const {
        getLabelLanguage
    } = useContext(DictionaryContext)

    const {
        nameLabel,
        namePlaceholder,
        nameHint,
        phoneLabel,
        phonePlaceholder,
        phoneHint,
        addressLabel,
        addressPlaceholder,
        addressHint,
        cityLabel,
        cityPlaceholder,
        cityHint,
        submitButtonCreate,
    } = getLabelLanguage('journal.vendor')

    const {
        hideToast,
        showToast
    } = useContext(ToastContext)

    const [fields, setFields] = useState<IFormField[]>([
        {
            field: Field.name,
            label: nameLabel,
            placeholder: namePlaceholder,
            type: TypeFormField.input,
            value: '',
            hint: nameHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: true,
            config: {
                input: {
                    maxLength: 255,
                    minLength: 4
                }
            }
        },
        {
            field: Field.phone,
            label: phoneLabel,
            placeholder: phonePlaceholder,
            type: TypeFormField.input,
            value: '',
            hint: phoneHint,
            validationType: FieldValidationType.numeric,
            dirty: false,
            valid: false,
            required: false,
            active: true,
            config: {

                input: {
                    maxLength: 16,
                    minLength: 8
                }
            }
        },
        {
            field: Field.address,
            label: addressLabel,
            placeholder: addressPlaceholder,
            type: TypeFormField.input,
            value: '',
            hint: addressHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: false,
            active: true,
            config: {
                input: {
                    maxLength: 64,
                    minLength: 4
                }
            }
        },
        {
            field: Field.city,
            label: cityLabel,
            placeholder: cityPlaceholder,
            type: TypeFormField.input,
            value: '',
            hint: cityHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: false,
            active: true,
            config: {
                input: {
                    maxLength: 64,
                    minLength: 4
                }
            }
        }
    ]);
    const formRef = useRef();
    const createVendor = useLoadingData()

    const onChangeField = (data: IFormField[]) => {
        setFields([...data])
    }

    const handlerSubmit = async (data: FormResult) => {
        hideToast(toastId)
        if (data?.valid) {
            setFields([...data.raw])
            let auxData = { ...data.data }
            const body = auxData as InsertVendorRequest
            body.idExternalEnterprise = journal?.idExternalEnterprise;
            createVendor.onChangeLoading(
                true
            )
            let result: GenericResponse = undefined
            result = await JournalController.insertVendor(body)
            consoleLog('handlerSubmit', result, body)
            createVendor.setData(result)
            const success = result.status === ResponseCodeDB.success
            if (success) {
                alertVendor.onChangeDisplay(false);
                getAllVendors?.();
            }
            createVendor.onChangeLoading(
                false
            )
            showToast({
                id: toastId,
                title: "Create Vendor",
                subtitle: result?.message,
                resultCode: result?.status
            })
        }
    };

    return (
        <FormComponent
            ref={formRef}
            fields={fields}
            handlerSubmitText={submitButtonCreate}
            containerStyle={{
                padding: '1rem'
            }}
            handlerSubmit={(data) => handlerSubmit(data)}
            onChangeField={onChangeField}
            loading={createVendor?.loadingsRef?.current?.find}
        />
    );
}
