import { LoadingDataActions } from '.';
import { CatalogData, ElementIteration } from '..';

export interface FormItemsDataActions {
    items: ElementIteration[];
}

export interface FormItemsDataProps<T = CatalogData> {
    data?: T[];
    hookData?: LoadingDataActions;
    dependency?: any;
    keyExtractor?: (item: T) => any;
    dependencyValue?: any;
}
