import React, { ReactNode, useRef } from 'react';
import { ScrollWrapperStyles } from '.';
import { scrollLeft } from '../../../../application';

interface ScrollWrapperComponentProps {
    scrollValue?: number;
    children: ReactNode;
}

export const ScrollWrapperComponent = ({ scrollValue = 600, children }: ScrollWrapperComponentProps) => {
    const ref = useRef();

    const scrollTo = (scrollOffset) => {
        scrollLeft(ref.current, scrollOffset, 500);
    };

    return (
        <div className="flex w-full">
            <div
                className={`${ScrollWrapperStyles.scroll_button} ${ScrollWrapperStyles.prev_button}`}
                onClick={() => scrollTo(-scrollValue)}
            >
                <i className={`pi pi-chevron-left ${ScrollWrapperStyles.scroll_icon}`}></i>
            </div>
            <div className={`flex ${ScrollWrapperStyles.section_scroll}`} style={{ width: '100%', columnGap: 24 }} ref={ref}>
                {children}
            </div>
            <div
                className={`${ScrollWrapperStyles.scroll_button} ${ScrollWrapperStyles.next_button}`}
                onClick={() => scrollTo(scrollValue)}
            >
                <i className={`pi pi-chevron-right ${ScrollWrapperStyles.scroll_icon}`}></i>
            </div>
        </div>
    );
};
