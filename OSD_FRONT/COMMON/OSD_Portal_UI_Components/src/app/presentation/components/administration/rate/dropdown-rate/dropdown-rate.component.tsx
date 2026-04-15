import { FormComponent } from "../../../ui";
import { useDropdownRateHook } from "./dropdown-rate.hook"
import React from "react"

interface DropdownRateProps {
    props: any; 
}

export const DropdownRateComponent = React.memo(({ props }: DropdownRateProps) => {

    const {formRef, fieldsDropdownRateForm , onChangeField} = useDropdownRateHook({props})

    return(
        <FormComponent
            ref={formRef}
            fields={fieldsDropdownRateForm}
            //handlerSubmitText={submitTextForm}
            containerStyle={{ padding: '0%'}}
            onChangeField={onChangeField}
            renderBottomSubmitForm={() => <></>}
            //loading={createUpdateData?.loadingsRef?.current?.find}
            //loadingView={}
                
        />
    )
})