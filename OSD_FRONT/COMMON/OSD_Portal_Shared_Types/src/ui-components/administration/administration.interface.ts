import { IFormField } from "../ui";
import { ClientPrefix } from ".";
import { LoadingDataActions } from "../loading-data.interface";
import { LocationByClientData, LocationByClientResponse } from "../../library-generic";

export interface DataTableFilterComponentProps {
    prefix?: ClientPrefix
    filter?: IFormField;
    onChangeValue?: (value: Record<string, any>) => void;
}

export interface IntegrationConfigFilterComponentProps {
    locations: LoadingDataActions<LocationByClientResponse, LocationByClientData, Record<string, any>>
    onChangeValue?: (value: Record<string, any>) => void;
}