import { FileDocument } from "./ui";

export interface IntegrationItem {
    code?: string;
    name: string;
    category?: string;
    description?: string;
    logo: FileDocument;
    status: string;
    url?: string;
    urlDomain?: string;
}