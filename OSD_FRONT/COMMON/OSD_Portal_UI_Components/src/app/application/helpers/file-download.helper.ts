import { saveAs } from 'file-saver';
import { BlockBlobClient } from '@azure/storage-blob';
import { consoleLog } from 'library-generic';

export const saveFileAs = (blob: Blob, fileName: string) => {
    saveAs(blob, fileName);
};

export const uploadFileToAzure = async (file: File, uploadUrl: string) => {
    const resp = {
        upload: false,
        errors: null,
    };
    try {
        const blockBlobClient = new BlockBlobClient(uploadUrl);

        await blockBlobClient.uploadData(file, {
            blobHTTPHeaders: {
                blobContentType: file.type,
            },
            blockSize: 4 * 1024 * 1024,
            concurrency: 5,
        });
        resp.upload = true;
    } catch (error: any) {
        consoleLog('Error uploading file:', error);
        resp.errors = error;
    }
    return resp;
};
