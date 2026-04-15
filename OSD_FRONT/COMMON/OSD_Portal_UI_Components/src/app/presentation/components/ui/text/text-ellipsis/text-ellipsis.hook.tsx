import { useEffect, useRef, useState } from 'react';
import { TextEllipsisComponentProps } from 'shared-types';

export const useTextEllipsisHook = (props: TextEllipsisComponentProps) => {
    const {
        container = {},
        numberLines = 1,
        text = '',
        rawText = '',
        textStyle = {},
        enableTooltip = true,
        onPressText,
    } = { ...props };

    const textRef = useRef<HTMLSpanElement>(null);
    const hiddenRef = useRef<HTMLSpanElement>(null);
    const [isTruncated, setIsTruncated] = useState(false);
    const [originalWidth, setOriginalWidth] = useState<number>(undefined);

    const checkTruncation = () => {
        if (textRef.current) {
            const el = textRef.current;
            const isTruncated = el.scrollWidth > el.clientWidth || el.scrollHeight > el.clientHeight;
            setIsTruncated(isTruncated);
        }
    };

    useEffect(() => {
        const timeout = setTimeout(() => {
            if (originalWidth === undefined && hiddenRef.current) {
                setOriginalWidth(hiddenRef.current.offsetWidth);
            }
        }, 0);

        return () => clearTimeout(timeout);
    }, [text]);

    useEffect(() => {
        const resizeObserver = new ResizeObserver(() => {
            checkTruncation();
        });

        if (textRef.current) {
            resizeObserver.observe(textRef.current);
        }
    }, [text, textRef?.current?.offsetWidth, hiddenRef?.current?.offsetWidth, originalWidth]);

    const dynamicTextStyle = {
        ...textStyle,
        WebkitLineClamp: numberLines,
    };

    const onPress = () => {
        onPressText?.();
    };

    return {
        textRef,
        hiddenRef,
        isTruncated,
        enableTooltip,
        text,
        rawText,
        numberLines,
        container,
        textStyle: dynamicTextStyle,
        originalWidth,
        onPress,
    };
};
