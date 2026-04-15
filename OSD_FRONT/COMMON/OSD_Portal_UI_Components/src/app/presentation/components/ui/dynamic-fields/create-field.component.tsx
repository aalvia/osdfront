import { CatalogController, consoleLog, generateUuid, onCancelGetAllMasterCatalog, onCancelGetCatalogData } from 'library-generic';
import React, { useContext, useEffect, useMemo, useRef, useState } from 'react';
import {
    CatalogData,
    CatalogDataRequest,
    CatalogDataResponse,
    CatalogKey,
    ElementIteration,
    FieldValidationType,
    FormResult,
    IFormField,
    ModuleData,
    ModuleResponse,
    TypeFormField,
    TypeLoading,
    TypeRadioButton
} from 'shared-types';
import { DynamicField } from '.';
import { FormComponent } from '..';
import {
    getIndexField,
    groupItemsWithAlias,
    strategyFillForm
} from '../../../../application';
import { useLoadingData } from '../../../hooks';
import { DictionaryContext } from '../../../providers';

interface Props {
    onAddField: (data: IFormField, extraData?: any) => void;
    field?: IFormField;
}

const DEFAULT_FIELDS_DATA = [
    TypeFormField.dropdown,
    TypeFormField.multiselect
]

const DEFAULT_FIELDS_DATA_FILL = [
    TypeFormField.dropdown,
    TypeFormField.multiselect
]

export const CreateFieldComponent = ({ onAddField, field }: Props) => {

    const {
        getLabelLanguage
    } = useContext(DictionaryContext)

    const {
        fieldLabel,
        fieldPlaceholder,
        fieldHint,
        labelLabel,
        labelPlaceholder,
        labelHint,
        typeLabel,
        typePlaceholder,
        typeHint,
        hintLabel,
        hintPlaceholder,
        hintHint,
        validationLabel,
        validationPlaceholder,
        validationHint,
        placeholderLabel,
        placeholderPlaceholder,
        placeholderHint,
        requiredLabel,
        requiredPlaceholder,
        requiredHint,
        sizeLabel,
        sizePlaceholder,
        sizeHint,
        dataLabel,
        dataPlaceholder,
        dataHint,
        minLengthLabel,
        minLengthPlaceholder,
        minLengthHint,
        maxLengthLabel,
        maxLengthPlaceholder,
        maxLengthHint
    } = getLabelLanguage('uiComponents.fields')

    const catalogData = useLoadingData<CatalogDataResponse, CatalogData>({ dataKey: 'data' })
    const masterCatalogData = useLoadingData<ModuleResponse, ModuleData>({ dataKey: 'data' })

    const dataCheckbox = {
        [DynamicField.required]: [
            {
                code: DynamicField.required,
                name: requiredLabel,
                description: requiredPlaceholder
            }
        ]
    }

    const formRef = useRef();
    const [fields, setFields] = useState<IFormField[]>([
        {
            field: DynamicField.type,
            label: typeLabel,
            placeholder: typePlaceholder,
            type: TypeFormField.dropdown,
            value: null,
            hint: typeHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: true,
            extraData: {
                data: []
            },
            config: {
                dropdown: {
                    enableFilter: true
                }
            },
            size: 6
        },
        {
            field: DynamicField.validationType,
            label: validationLabel,
            placeholder: validationPlaceholder,
            type: TypeFormField.dropdown,
            value: null,
            hint: validationHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: false,
            extraData: {
                data: []
            },
            config: {
                dropdown: {
                    enableFilter: true
                }
            },
            size: 6
        },
        {
            field: DynamicField.minLength,
            label: minLengthLabel,
            placeholder: minLengthPlaceholder,
            type: TypeFormField.input,
            value: 2,
            hint: minLengthHint,
            validationType: FieldValidationType.numeric,
            dirty: true,
            valid: true,
            required: true,
            active: false,
            config: {
                input: {
                    isNumber: true
                }
            },
            extraData: {
                type: TypeFormField.input
            },
            size: 6
        },
        {
            field: DynamicField.maxLength,
            label: maxLengthLabel,
            placeholder: maxLengthPlaceholder,
            type: TypeFormField.input,
            value: 512,
            hint: maxLengthHint,
            validationType: FieldValidationType.numeric,
            dirty: true,
            valid: true,
            required: true,
            active: false,
            config: {
                input: {
                    isNumber: true
                }
            },
            extraData: {
                type: TypeFormField.input
            },
            size: 6
        },
        {
            field: DynamicField.data,
            label: dataLabel,
            placeholder: dataPlaceholder,
            type: TypeFormField.dropdown,
            value: null,
            hint: dataHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: false,
            extraData: {
                data: []
            },
            config: {
                dropdown: {
                    enableFilter: true
                }
            },
            size: 6
        },
        {
            field: DynamicField.field,
            label: fieldLabel,
            placeholder: fieldPlaceholder,
            type: TypeFormField.input,
            value: '',
            hint: fieldHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: true,
            config: {
                input: {
                    maxLength: 255,
                    minLength: 4,
                    enableCapitalize: false
                }
            },
            size: 6
        },
        {
            field: DynamicField.label,
            label: labelLabel,
            placeholder: labelPlaceholder,
            type: TypeFormField.input,
            value: '',
            hint: labelHint,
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
            },
            size: 6
        },
        {
            field: DynamicField.placeholder,
            label: placeholderLabel,
            placeholder: placeholderPlaceholder,
            type: TypeFormField.input,
            value: '',
            hint: placeholderHint,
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
            },
            size: 6
        },
        {
            field: DynamicField.hint,
            label: hintLabel,
            placeholder: hintPlaceholder,
            type: TypeFormField.input,
            value: '',
            hint: hintHint,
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
            },
            size: 6
        },
        {
            field: DynamicField.size,
            label: sizeLabel,
            placeholder: sizePlaceholder,
            type: TypeFormField.input,
            value: 12,
            hint: sizeHint,
            validationType: FieldValidationType.none,
            dirty: true,
            valid: true,
            required: true,
            active: true,
            config: {
                input: {
                    isNumber: true,
                    min: 1,
                    max: 12
                }
            },
            size: 6
        },
        {
            field: DynamicField.required,
            type: TypeFormField.checkBox,
            value: dataCheckbox[DynamicField.required],
            hint: requiredHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: false,
            active: true,
            config: {
                radio: {
                    typeCheckBox: TypeRadioButton.toggle
                },
            },
            extraData: {
                data: dataCheckbox[DynamicField.required]
            }
        }
    ]);
    const fieldsRef = useRef<IFormField[]>([])
    fieldsRef.current = fields

    const catalogItems = useMemo(() => {
        return groupItemsWithAlias(
            catalogData.getDataList(),
            'nameCatalog',
            {
                [CatalogKey.fieldType]: DynamicField.type,
                [CatalogKey.fieldValidationType]: DynamicField.validationType,
                [CatalogKey.catalogFormData]: DynamicField.data
            }
        )
    }, [
        catalogData?.dataRef?.current
    ])

    const masterCatalogItems: ElementIteration[] = useMemo(() => {
        let items: ElementIteration[] = null;
        if (masterCatalogData?.dataRef?.current) {
            items = masterCatalogData.existDataList() ? masterCatalogData.getDataList().map(item => ({
                code: item.idMasterCatalog,
                name: item.name,
                description: item.description
            })) : []
        }
        return items
    }, [
        masterCatalogData?.dataRef?.current
    ])

    const isActiveDataField = useMemo(() => {
        return fieldsRef?.current?.[getIndexField(fieldsRef?.current, DynamicField.data) as number]?.active
    }, [
        fieldsRef?.current?.[getIndexField(fieldsRef?.current, DynamicField.data) as number]?.active
    ])

    useEffect(() => {
        onGetCatalogData()
        return () => {
            onCancelGetCatalogData()
        }
    }, [])

    useEffect(() => {
        onGetAllMasterCatalog()
        return () => {
            onCancelGetAllMasterCatalog()
        }
    }, [
        isActiveDataField
    ])

    useEffect(() => {
        onFillDataItems()
    }, [
        catalogItems,
    ])

    useEffect(() => {
        onFillDataMasterItems()
    }, [
        masterCatalogItems
    ])

    useEffect(() => {
        onChangeFieldData()
    }, [
        fieldsRef?.current?.[getIndexField(fieldsRef?.current, DynamicField.type) as number]?.value?.code
    ])

    useEffect(() => {
        onChangeFieldRequired()
    }, [
        fieldsRef?.current?.[getIndexField(fieldsRef?.current, DynamicField.required) as number]?.value?.length
    ])

    useEffect(() => {
        onFillFields()
    }, [
        field,
        catalogItems
    ])

    const onFillFields = () => {
        if (!field?.field) return null
        let auxFields = [...fieldsRef.current]
        auxFields = strategyFillForm(auxFields, field, catalogItems)
        setFields(auxFields);
    };


    const onChangeFieldRequired = () => {
        const auxFields = [...fieldsRef.current]
        const [
            indexHint,
            indexRequired
        ] = getIndexField(auxFields, [
            DynamicField.hint,
            DynamicField.required
        ]) as number[]
        auxFields[indexHint].active = auxFields[indexRequired].value?.length > 0
        setFields(auxFields)
    }

    const onChangeFieldData = () => {
        const auxFields = [...fieldsRef.current]
        const [
            indexType,
            indexValidationType,
            indexData
        ] = getIndexField(auxFields, [
            DynamicField.type,
            DynamicField.validationType,
            DynamicField.data
        ]) as number[]
        auxFields[indexData].active = DEFAULT_FIELDS_DATA.some(dfd => dfd === auxFields[indexType].value?.name)
        auxFields[indexValidationType].active = auxFields[indexType]?.value?.name === TypeFormField.input
        auxFields.forEach(field => {
            if (field?.extraData?.type) {
                field.active = auxFields[indexType]?.value?.name === field?.extraData?.type
            }
        })
        setFields(auxFields)
    }

    const onFillDataItems = () => {
        const auxFields = [...fieldsRef.current]
        auxFields.forEach(f => {
            if (DEFAULT_FIELDS_DATA_FILL.some(dfd => dfd === f.type)) {
                f.extraData.data = catalogItems[f.field]
            }
        })
        setFields(auxFields)
    }

    const onFillDataMasterItems = () => {
        const auxFields = [...fieldsRef.current]
        const indexData = getIndexField(auxFields, DynamicField.data) as number
        auxFields[indexData].extraData.data = masterCatalogItems
        auxFields[indexData].value = masterCatalogItems?.find?.(i => i.code === field?.[DynamicField.data] || i.name === field?.[DynamicField.data]) ?? null
        auxFields[indexData].valid = !!auxFields[indexData].value?.code
        auxFields[indexData].dirty = !!auxFields[indexData].value?.code
        setFields(auxFields)
    }

    const onGetCatalogData = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        catalogData.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const body: CatalogDataRequest = {
            name: [
                CatalogKey.fieldType,
                CatalogKey.fieldValidationType
            ]
        }
        const result = await CatalogController.getCatalogData(body)
        consoleLog('onGetCatalogData', result, body)
        catalogData.setData(result)
        catalogData.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
    }

    const onGetAllMasterCatalog = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        if (!isActiveDataField) return null
        if (masterCatalogData.existDataList()) return null
        masterCatalogData.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const result = await CatalogController.getAllMasterCatalog()
        consoleLog('onGetAllMasterCatalog', result)
        masterCatalogData.setData(result)
        masterCatalogData.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
    }

    const onChangeField = (data: IFormField[]) => {
        consoleLog('onChangeField', data)
        setFields([...data])
    }

    const handlerSubmit = async (data: FormResult) => {
        if (data?.valid) {
            setFields([...data.raw])
            if (data.data[DynamicField.type].name !== TypeFormField.input) {
                delete data?.data?.[DynamicField.minLength]
                delete data?.data?.[DynamicField.maxLength]
            }
            const auxData = {
                ...data.data,
                [DynamicField.required]: data.data[DynamicField.required].length > 0,
                [DynamicField.type]: data.data[DynamicField.type]?.name,
                [DynamicField.validationType]: data?.data?.[DynamicField.validationType]?.name ?? FieldValidationType.none,
                extraData: {
                    data: data.data[DynamicField.type].name === TypeFormField.checkBox ? [{
                        code: data.data[DynamicField.field],
                        name: data.data[DynamicField.label],
                        description: data.data[DynamicField.placeholder],
                    }] : [],
                    [DynamicField.type]: data.data[DynamicField.type]?.code,
                    [DynamicField.validationType]: data.data[DynamicField.validationType]?.code ?? catalogItems?.[DynamicField.validationType]?.find?.(i => i?.name === FieldValidationType.none)?.code,
                    id: field?.extraData?.id ?? generateUuid()
                }
            } as IFormField
            auxData[DynamicField.data] = data.data[DynamicField.data]?.code
            consoleLog('handlerSubmit', auxData)
            onAddField(auxData, field);
        }
    };

    return (
        <FormComponent
            ref={formRef}
            fields={fieldsRef.current}
            handlerSubmitText="Save"
            containerStyle={{
                padding: '1rem'
            }}
            handlerSubmit={(data) => handlerSubmit(data)}
            onChangeField={onChangeField}
            loadingView={
                catalogData?.loadingsRef?.current?.find
            }
        />
    );
}
