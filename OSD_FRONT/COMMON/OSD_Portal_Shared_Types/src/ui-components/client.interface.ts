import { ElementIteration } from "../library-generic";

export interface ClientContextProps {
    clientItems: ElementIteration[];
    selectedClient: ElementIteration;
    showReportSelector: boolean;
    clientSectionShown: boolean;
    idExternalEnterprise: string;
    onChangeSelectedClient: (item: ElementIteration) => void;
    setShowReportSelector: (value: boolean) => void;
    setClientSectionShown: (value: boolean) => void;
}