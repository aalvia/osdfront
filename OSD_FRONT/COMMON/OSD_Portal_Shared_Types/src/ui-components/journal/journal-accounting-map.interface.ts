import { AccountClientData, ElementIteration } from "../..";

export interface AccountingMapAccountItem extends ElementIteration {
    extraData: AccountClientData
}

export interface AccountingMapAccountItemComponentProps {
    item: AccountingMapAccountItem;
}