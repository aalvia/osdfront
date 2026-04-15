import React from 'react';
import Masonry from 'react-masonry-css';
import { MansoryStyles, useMansoryHook } from '.';
import { MansoryComponentProps } from 'shared-types';

export const MansoryComponent = (props: MansoryComponentProps) => {
    const {
        breakpoints,
        className,
        columnClassName,
        itemClassName,
        container,
        content,
        itemList,
        renderEmpty,
        renderElement,
    } = useMansoryHook(props);

    return (
        <Masonry
            breakpointCols={breakpoints}
            className={`${MansoryStyles.grid} ${className}`}
            columnClassName={`${MansoryStyles.gridColumn} ${columnClassName}`}
            style={{ ...container }}
        >
            {itemList.map((item, index) => (
                <div
                    key={`MansoryComponent${item.code}_${index + 1}`}
                    className={`${MansoryStyles.item} ${itemClassName}`}
                    style={{ ...content }}
                >
                    {typeof item === 'number' ? renderEmpty : renderElement(item, index)}
                </div>
            ))}
        </Masonry>
    );
};
