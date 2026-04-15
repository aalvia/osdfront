import { Button } from 'primereact/button';
import React from 'react';
import { FileUploadComponentProps } from 'shared-types';
import { FileUploadStyles, useFileUploadHook } from '.';

export const FileUploadComponent = (props: FileUploadComponentProps) => {
    const { fieldFileRef, onPress, renderFiles, renderContent } = useFileUploadHook(props);

    return (
        <div
            style={{
                opacity: fieldFileRef?.current?.disabled ? 0.38 : 1,
            }}
        >
            <Button className={FileUploadStyles.container} onClick={onPress} type="button">
                {renderContent}
            </Button>
            {renderFiles}
        </div>
    );
};
