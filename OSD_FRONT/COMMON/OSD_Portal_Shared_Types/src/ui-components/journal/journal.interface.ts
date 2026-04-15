import { JournalListData } from "../../library-generic";
import { IFormField } from "../ui";

export interface DataTableYearFilterComponentProps {
    filter?: IFormField;
    onChangeValue?: (value: Record<string, any>) => void;
}

export interface JournalDetailsPageProps {
    journal: JournalListData,
    setJournal: (value: any) => void
}