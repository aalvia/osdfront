import React from 'react'
import { useIntegrationConfigFilterHook } from '.'
import { DropdownComponent } from '../../ui';
import { IntegrationConfigFilterComponentProps } from 'shared-types';

export const IntegrationConfigFilterComponent = (props: IntegrationConfigFilterComponentProps) => {
    const {
        fields,
        onChangeFieldValue
    } = useIntegrationConfigFilterHook(props)

    return ( 
        <div className="flex flex-wrap justify-content-end">
            {
                fields.filter(field => field.active).map(field => {
                    return (
                        <div key={field.field} className="col-12 md:col-6">
                            <DropdownComponent
                                field={field}
                                onChangeValue={onChangeFieldValue}
                            />
                        </div>
                    );
                })
            }
        </div>
    );
}