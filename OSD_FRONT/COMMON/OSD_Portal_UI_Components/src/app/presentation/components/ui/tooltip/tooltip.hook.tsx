import { useRef } from 'react';

export const useTooltipHook = () => {
    const ref = useRef<HTMLDivElement>(null);

    return {
        ref,
    };
};
