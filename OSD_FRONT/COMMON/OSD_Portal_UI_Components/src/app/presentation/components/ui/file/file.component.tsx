import React from 'react';
import { FileComponentProps, IconFamily } from 'shared-types';

import { colors } from '../../../../domain';
import { IconComponent } from '../icon';
import { FileStyles, useFileHook } from './';

export const FileComponent = (props: FileComponentProps) => {
    const { disabled } = props;
    const { filename, previewFile, onPressRemove } = useFileHook(props);

    return (
        <div className={FileStyles.container} onClick={previewFile}>
            <IconComponent
                name="IoDocumentOutline"
                family={IconFamily.ion5}
                color={colors.darkLight}
                container={{ paddingBlock: 0 }}
            />
            <div className={FileStyles.content}>
                <p style={{ color: colors.darkLight }}>{filename}</p>
            </div>
            <div className={FileStyles.button}>
                {!disabled && (
                    <span onClick={onPressRemove} id="remove_file_button">
                        <IconComponent
                            name="IoCloseOutline"
                            family={IconFamily.ion5}
                            color={colors.darkLight}
                            container={{ paddingBlock: 0 }}
                        />
                    </span>
                )}
            </div>
        </div>
    );
};
