import React, { useCallback, useMemo } from 'react';
import { ElementIteration, MansoryComponentProps } from 'shared-types';
import { SkeletonComponent } from '../skeleton/skeleton.component';

export const useMansoryHook = (props: MansoryComponentProps) => {
    const {
        className = '',
        columnClassName = '',
        itemClassName = '',
        container = {},
        content = {},
        items,
        breakpoints = {
            default: 4,
            1100: 3,
            768: 2,
            500: 1,
        },
        emptySize = 1,
        renderEmpty = <SkeletonComponent width="2" height="1rem" borderRadius="0.5rem" />,
        renderItem,
    } = { ...props };

    const renderElement = useCallback(
        (item: ElementIteration, index?: number) => {
            if (renderItem) return renderItem?.(item, index);
            return item.code;
        },
        [items, renderItem]
    );

    const itemList = useMemo(() => {
        return items?.length > 0 ? items : new Array(emptySize).fill(0);
    }, [items, emptySize]);

    return {
        breakpoints,
        className,
        columnClassName,
        itemClassName,
        container,
        content,
        itemList,
        emptySize,
        renderEmpty,
        renderElement,
    };
};
