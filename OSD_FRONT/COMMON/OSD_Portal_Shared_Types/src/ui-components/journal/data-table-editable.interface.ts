import { ElementIteration, JournalListData } from "../../library-generic";

export interface LocationOptionData extends ElementIteration {
    practiceName?: string;
    disabled?: boolean;
}

export interface JournalDataTableValue {
    id?: string;
    idJournalDetail?: string;
    account: ElementIteration;
    debit: number;
    credit: number;
    location: LocationOptionData;
    vendor: ElementIteration;
    txnDescription: string;
    memo: string;
    priority?: number;
}

export interface DataTableEditableComponentProps {
    value?: JournalDataTableValue[];
    selectedLocation?: ElementIteration;
    locationsOptions: LocationOptionData[];
    accountsOptions: ElementIteration[];
    loading?: boolean;
    journal?: JournalListData;
    onChangeValue?: (value: any[]) => void;
}