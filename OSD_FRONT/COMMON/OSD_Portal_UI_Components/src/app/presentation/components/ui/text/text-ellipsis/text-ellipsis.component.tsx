import { Tooltip } from 'primereact/tooltip';
import React from 'react';
import { TextEllipsisComponentProps } from 'shared-types';
import { TextEllipsisStyles } from '.';
import { useTextEllipsisHook } from './text-ellipsis.hook';

export const TextEllipsisComponent = (props: TextEllipsisComponentProps) => {
    const { textRef, hiddenRef, isTruncated, enableTooltip, text, rawText, container, textStyle, originalWidth, onPress } =
        useTextEllipsisHook(props);

    return (
        <div className={TextEllipsisStyles.container} style={{ ...container }}>
            {isTruncated && enableTooltip ? (
                <Tooltip target={textRef} content={rawText || text} position="top" autoHide={false} />
            ) : null}
            <span ref={textRef} className={TextEllipsisStyles.text} style={{ ...textStyle }} onClick={onPress}>
                {text}
            </span>
            {enableTooltip ? (
                <span
                    ref={hiddenRef}
                    className={TextEllipsisStyles.text}
                    style={{
                        ...textStyle,
                        position: 'absolute',
                        visibility: 'hidden',
                        whiteSpace: 'nowrap',
                        width: typeof originalWidth === 'number' ? 0 : originalWidth,
                    }}
                >
                    {text}
                </span>
            ) : null}
        </div>
    );
};
