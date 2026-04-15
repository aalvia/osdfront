import { useEffect, useRef, useState } from "react"
import { FieldValidationType, FormComponentPropsRef, IFormField, TypeFormField } from "shared-types"
import { emit, off, on } from "../hooks/rate-event-emit.hook";

export const useDropdownRateHook = ({props}: { props?: any })  => {
    const EMPTY_UUID = "00000000-0000-0000-0000-000000000000";
    
    const formRef = useRef<FormComponentPropsRef>(null)
    const [codeAndName, setCodeAndName] = useState<any[]>()
    const [valueCodeAndName, setValueCodeAndName] = useState<any>(null);

    useEffect(()=>{
        const result = props.getDataList()
        const dataExit = props.existDataList()

        if(dataExit){
            const resultFilter = result.map(({ idExternalEnterprise, name }) => ({
                code: idExternalEnterprise,
                name: name,
                }));
            
                const generic = [
                ...resultFilter,
                { code: EMPTY_UUID, name:  "Generic" }
                ];

            setCodeAndName(generic)

        }

    }, [props])
    
    useEffect(() => {
        if (codeAndName) {
            setFieldsDropdownRateForm(prevFields =>
                prevFields.map(field =>
                    field.field === 'client'
                        ? { ...field, extraData: { data: codeAndName } }
                        : field
                )
            );
        }
    }, [codeAndName])

    useEffect(() => {
        if (valueCodeAndName) {
            setFieldsDropdownRateForm(prevFields =>
                prevFields.map(field =>
                    field.field === 'client'
                        ? { ...field, value: valueCodeAndName }
                        : field
                )
            );
        }
    }, [valueCodeAndName])

    
    const [fieldsDropdownRateForm, setFieldsDropdownRateForm] = useState<IFormField[]>([
        {
            field: 'client',
            type: TypeFormField.dropdown,
            value: valueCodeAndName,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: true, 
            config: {
                input:{
                },
                dropdown: {
                    enableFilter: true,
                    dataKey: 'code',
                },
                sizes: {
                    xs: 12,
                    sm: 6,
                    md: 4,
                    lg: 4,
                    xl: 4,
                    xxl: 4,
                    xxxl: 4
                },
                
                },
                extraData: { data: codeAndName ?? [] }
            }

    ])

    const onResetForm = () => {
        const auxFields = formRef?.current?.onResetForm?.()
        setFieldsDropdownRateForm(auxFields)
    }
        
    const onChangeField = (data: IFormField[]): void => {  
        const clientId = data[0]?.value?.code ?? EMPTY_UUID;
        emit('dropdownRateID', clientId);
    }

    useEffect(()=>{
            const handlevalueCodeAndName=( data )=>{ setValueCodeAndName(data) }
                
            on("emitRateIdExtE", handlevalueCodeAndName);
    
            return () => { off("emitRateIdExtE", handlevalueCodeAndName); };
        },[])
        
    return{
        formRef,
        fieldsDropdownRateForm,
        onChangeField,
        onResetForm
    }
}