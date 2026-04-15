import { FileDocument } from "../ui";

export interface AdsItem extends FileDocument {
    adsName?: string;
    startDate?: string;
    endDate?: string;
}

export interface AdsItemComponentProps {
    item?: AdsItem;
    onRemoveItem?: (item: AdsItem) => void;
}