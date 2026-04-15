import React from "react"
import {UseFormRateHook } from './form-rate.hook'
import { ButtonIconPosition } from "shared-types"
import { ButtonComponent, FormComponent } from "../../../ui"

export const FormRateComponent = ({props, callback}) => {
  

    const {formRef, fieldsRateForm, handlerSubmit, onChangeField}= UseFormRateHook({props, callback})

    const renderSubmitButton = () => {
      
        return ( 
          <div style={{ display: 'flex', justifyContent: 'end', marginTop: '5px', marginRight:'5px', marginBottom:'12px' }}>
            <ButtonComponent
              rounded={false}
              onPressButton={()=>{handlerSubmit()}}
              textButton="Save"
              iconPos={ButtonIconPosition.left}
              className='btn-secondary btn-icon'
              container={{ borderRadius: 5 }}
            />
          </div>
        );
      };


    return( 
        
            <FormComponent
                ref={formRef}
                fields={fieldsRateForm}
                //handlerSubmitText={submitTextForm}
                containerStyle={{ padding: '0%'}}
                renderBottomSubmitForm={()=> renderSubmitButton()}
                onChangeField={onChangeField}
                //handlerSubmit={(data) =>(console.log(data, 'hi'))}
                //loading={createUpdateData?.loadingsRef?.current?.find}
                //loadingView={}
                    
            />
           
    )
}