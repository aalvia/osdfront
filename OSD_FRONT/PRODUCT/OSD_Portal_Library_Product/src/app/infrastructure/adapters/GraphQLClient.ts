import { DocumentNode } from 'graphql';
import { GraphQLClient } from 'library-generic';
import { ResponseCodeStatus } from 'shared-types';
import { MutationContext, QueryContext } from 'shared-types-product';

import { ApolloClient, ApolloLink, HttpLink, InMemoryCache } from '@apollo/client';
import { onError } from '@apollo/client/link/error';

export class GraphQLClientProduct extends GraphQLClient {
    client: typeof GraphQLClient.prototype.client;
    constructor(uri: string, headers: Record<string, string>) {
        super(uri, headers);
        const httpLink = new HttpLink({ uri, headers });
        const errorLink = onError(({ networkError, operation }) => {
            if (networkError) {
                networkError['statusCode'] =
                    networkError.message === 'Failed to fetch'
                        ? ResponseCodeStatus.errorNetwork
                        : (operation.getContext()?.response?.status ?? null);
            }
        });
        this.client = new ApolloClient({
            cache: new InMemoryCache(),
            link: ApolloLink.from([errorLink, httpLink]),
            headers,
        }) as any;
    }

    static async createInstance(uri: string, headers?: Record<string, string>): Promise<GraphQLClientProduct> {
        const baseHeaders = this.buildHeaders();
        const newHeaders = { ...baseHeaders, ...headers };
        return new GraphQLClientProduct(uri, newHeaders);
    }

    async execute<TData>(
        document: DocumentNode,
        variables: Record<string, any>,
        contextKey: QueryContext | MutationContext,
        signal?: AbortSignal
    ): Promise<TData> {
        return this.executeWithRetry(
            async () => {
                let response;
                const options: Record<string, any> = { variables, context: { fetchOptions: { signal } } };
                switch (true) {
                    case contextKey in QueryContext:
                        options['query'] = document;
                        response = await this.client['query']<TData>(options as any);
                        break;
                    case contextKey in MutationContext:
                        options['mutation'] = document;
                        response = await this.client['mutate']<TData>(options as any);
                        break;
                    default:
                        break;
                }
                return response.data?.[contextKey] as TData;
            },
            (res) => !!res,
            contextKey
        );
    }

    async query<TData>(
        query: DocumentNode,
        variables: Record<string, any>,
        context: QueryContext,
        signal?: AbortSignal
    ) {
        return this.execute<TData>(query, variables, context, signal);
    }

    async mutate<TData>(
        mutation: DocumentNode,
        variables: Record<string, any>,
        context: MutationContext,
        signal?: AbortSignal
    ) {
        return this.execute<TData>(mutation, variables, context, signal);
    }
}
