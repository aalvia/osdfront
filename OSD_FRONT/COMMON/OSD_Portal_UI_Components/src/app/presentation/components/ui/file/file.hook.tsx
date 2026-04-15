import { useMemo } from 'react';
import { FileComponentProps } from 'shared-types';

export const useFileHook = (props: FileComponentProps) => {
    const { file, onRemoveFile } = { ...props };

    const { ext, name, url, base64, mimeType } = { ...file };

    const filename = useMemo(() => {
        return `${name}.${ext}`;
    }, [name, ext]);

    const onPressRemove: React.MouseEventHandler = (event) => {
        event.stopPropagation();
        onRemoveFile?.(file);
    };

    const previewFile: React.MouseEventHandler = (event) => {
        event.stopPropagation();
        if (url) {
            window.open(url, '_blank');
        } else if (base64 && mimeType) {
            const byteCharacters = atob(base64);
            const byteNumbers = new Array(byteCharacters.length);
            for (let i = 0; i < byteCharacters.length; i++) {
                byteNumbers[i] = byteCharacters.codePointAt(i) ?? 0;
            }
            const byteArray = new Uint8Array(byteNumbers);
            const blob = new Blob([byteArray], { type: mimeType });
            const blobUrl = URL.createObjectURL(blob);
            window.open(blobUrl, '_blank');
            // Optionally revoke the URL after some time
            setTimeout(() => URL.revokeObjectURL(blobUrl), 10000);
        }
    };

    return {
        filename,
        previewFile,
        onPressRemove,
    };
};
