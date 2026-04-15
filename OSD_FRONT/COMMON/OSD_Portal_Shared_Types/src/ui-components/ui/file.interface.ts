import { FileType, IFormField } from '.';

export interface FileUploadComponentProps {
    field: IFormField;
    onChangeValue?: (field: IFormField) => void;
}

export interface FileDocument {
    name?: string;
    type?: FileType;
    size?: number;
    ext?: string;
    base64?: string;
    url?: string;
    mimeType?: string;
    file?: File;
}

export interface FileComponentProps {
    file: FileDocument;
    onRemoveFile?: (file: FileDocument) => void;
    disabled?: boolean;
}

export interface FileFieldConfig {
    multiselect?: boolean;
    maxSize?: number;
    maxWidth?: number;
    maxHeight?: number;
    accept?: string;
    type?: FileType;
    isBase64?: boolean;
}

export interface ImageFile {
    base64?: string;
    imageName?: string;
    imageType?: string;
}
