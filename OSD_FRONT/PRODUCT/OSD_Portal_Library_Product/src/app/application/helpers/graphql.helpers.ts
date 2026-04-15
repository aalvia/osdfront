import { capitalizeGraphContextText, consoleLog } from 'library-generic';
import { MutationContext, QueryContext } from 'shared-types-product';

import { gql } from '@apollo/client';

export const generateGraphQLRequest = (context: QueryContext | MutationContext, hasParams: boolean = false) => {
    try {
        const capitalizedContext = capitalizeGraphContextText(context);
        const isMutation = Object.values(MutationContext).includes(context as MutationContext);
        const operationType = isMutation ? 'mutation' : 'query';

        const params = hasParams ? '($data: String!)' : '';
        const paramsUsage = hasParams ? '(data: $data)' : '';
        const queryString = `${operationType} ${capitalizedContext} ${params} { 
            ${context}${paramsUsage} {
                status 
                message 
                data 
            }
        }`;
        return gql(queryString);
    } catch (error) {
        consoleLog('generateGraphQLRequest (Product)', error);
        return null;
    }
};
