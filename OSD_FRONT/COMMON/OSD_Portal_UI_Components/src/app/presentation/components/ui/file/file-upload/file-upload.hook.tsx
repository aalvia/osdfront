import { validateDimensions, validateFileSize } from 'library-generic';
import React, { useContext, useEffect, useMemo, useRef, useState } from 'react';
import {
    FileDocument,
    FileType,
    FileUploadComponentProps,
    IconFamily,
    IFormField,
    ResponseCodeDB,
    ToastActionId,
} from 'shared-types';
import { FileUploadStyles } from '.';
import { colors } from '../../../../../domain';
import { DictionaryContext, ToastContext } from '../../../../providers';
import { IconComponent } from '../../icon';
import { FileComponent } from '../file.component';

export const useFileUploadHook = (props: FileUploadComponentProps) => {
    const { field, onChangeValue } = { ...props };
    const { config = {} } = field;
    const { file = {} } = config;
    const { isBase64 = true } = file;

    const { getLabelLanguage } = useContext(DictionaryContext);

    const { showToast } = useContext(ToastContext);

    const { placeholder } = getLabelLanguage('uiComponents.fileUpload');

    const [fieldFile, setFieldFile] = useState<IFormField>(null);
    const fieldFileRef = useRef<IFormField>(null);
    fieldFileRef.current = fieldFile;

    useEffect(() => {
        setFieldFile({
            placeholder,
            ...field,
        });
    }, [props, field?.value, placeholder]);

    const activeMultiselect = useMemo(() => {
        return !fieldFileRef?.current?.config?.file?.multiselect && fieldFileRef?.current?.value?.length > 0;
    }, [fieldFileRef?.current, props]);

    const convertToBase64 = (file: File): Promise<string> => {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => resolve(reader.result as string);
            reader.onerror = (error) => reject(error);
            reader.readAsDataURL(file);
        });
    };

    const getFileSubstring = (value: string, search = '.', index = 1): string => {
        const parts = value.split(search);
        return parts.length > 1 ? parts[parts.length - index] : 'unknown';
    };

    const handleFileSelect = async (event: React.ChangeEvent<HTMLInputElement>) => {
        if (event.target.files) {
            let isValid = true;
            const files = Array.from(event.target.files);
            const result: FileDocument[] = await Promise.all(
                files.map(async (file) => {
                    if (field?.config?.file) {
                        if (field?.config?.file.maxSize) {
                            isValid = validateFileSize(file, field.config.file.maxSize);
                        }
                        if (field?.config?.file.maxWidth && field?.config?.file.maxHeight) {
                            isValid =
                                isValid &&
                                (await validateDimensions(file, field.config.file.maxWidth, field.config.file.maxHeight));
                        }
                    }
                    let base64 = null;
                    const ext = getFileSubstring(file.name);
                    const name = getFileSubstring(file.name, '.', 2);
                    let fileObject: FileDocument = {
                        name,
                        size: file.size,
                        type: field.config?.file?.type || FileType.image,
                        ext,
                        mimeType: file.type,
                    };
                    if (isBase64) {
                        base64 = await convertToBase64(file);
                        base64 = getFileSubstring(base64, ',');
                        fileObject.base64 = base64;
                    } else {
                        fileObject.file = file;
                    }
                    return fileObject;
                })
            );
            const auxField = { ...fieldFileRef.current };
            auxField.value = [...result];
            auxField.valid = true;
            auxField.dirty = true;
            if (!isValid) {
                showToast({
                    id: ToastActionId.file,
                    title: 'Upload File',
                    subtitle: field.hint,
                    resultCode: ResponseCodeDB.error,
                });
                return;
            }
            onChangeValue?.(auxField);
            setFieldFile(auxField);
        }
    };

    const onPress = (event: any) => {
        event?.preventDefault?.();
        if (activeMultiselect || field.disabled) return null;
        const fileInput: any = document.createElement('input');
        fileInput.type = 'file';
        fileInput.accept = fieldFileRef?.current?.config?.file?.accept || 'image/*';
        fileInput.multiple = fieldFileRef?.current?.config?.file?.multiselect ?? false; // Permite seleccionar múltiples archivos
        fileInput.onchange = handleFileSelect; // Asignamos el manejador del evento
        fileInput.click(); // Simulamos un clic para abrir el explorador de archivos
    };

    const onRemoveFile = (file: FileDocument) => {
        if (field.disabled) return;
        const auxField = { ...fieldFileRef.current };
        const exist = auxField?.value?.some?.((item) => item?.name === file?.name);
        auxField.dirty = true;
        if (exist) {
            const indexFile = auxField.value.findIndex((item) => item?.name === file?.name);
            auxField.value.splice(indexFile, 1);
        }
        auxField.valid = auxField?.value?.length > 0;
        onChangeValue?.(auxField);
        setFieldFile(auxField);
    };

    const renderFiles = useMemo(() => {
        if (!fieldFileRef?.current?.config?.file?.multiselect) return null;
        if (fieldFileRef?.current?.value?.length > 0) {
            return (
                <div>
                    {fieldFileRef.current.value.map((item, index) => (
                        <FileComponent
                            key={`${item.name}_${index + 1}`}
                            file={item}
                            onRemoveFile={onRemoveFile}
                            disabled={field.disabled}
                        />
                    ))}
                </div>
            );
        }
        return null;
    }, [fieldFileRef?.current?.value, props]);

    const renderContent = useMemo(() => {
        if (activeMultiselect) {
            return (
                <FileComponent file={fieldFileRef.current.value[0]} onRemoveFile={onRemoveFile} disabled={field.disabled} />
            );
        }
        return (
            <div className={FileUploadStyles.item}>
                <div className={FileUploadStyles.leftItem}>
                    <p className={FileUploadStyles.placeholder}>{fieldFileRef?.current?.placeholder}</p>
                </div>
                <IconComponent
                    family={IconFamily.ion5}
                    name="IoDocumentAttachOutline"
                    color={`${colors.black}60`}
                    container={{
                        padding: 0,
                        marginLeft: 10,
                    }}
                />
            </div>
        );
    }, [activeMultiselect, fieldFileRef?.current, props]);

    return {
        fieldFileRef,
        onPress,
        renderFiles,
        renderContent,
    };
};
