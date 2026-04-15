import React from 'react';
import JsonFormatter from 'react-json-formatter';
import { JsonFormatComponentProps } from 'shared-types';
import { useJsonFormatHook } from '.';
import { colors } from '../../../../domain';

export const JsonFormatComponent = (props: JsonFormatComponentProps) => {

    const {
        jsonObject,
        renderTitle
    } = useJsonFormatHook(props)

    return (
        <div>
            { renderTitle }
            <JsonFormatter
                json={jsonObject}
                tabWith={4}
                jsonStyle={{
                    propertyStyle: {
                        color: colors.darkLight
                    },
                    stringStyle: {
                        color: colors.secondary
                    },
                    numberStyle: {
                        color: colors.blue
                    },
                    booleanStyle: {
                        color: colors.primary
                    },
                    nullStyle: {
                        color: colors.warning
                    },
                    tabSpaceStyle: {
                        width: 25
                    }
                }}
            />
        </div>
    )
}