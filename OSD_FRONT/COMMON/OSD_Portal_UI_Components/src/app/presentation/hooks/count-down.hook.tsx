import { consoleLog, countDownDate } from 'library-generic';
import { useEffect, useRef, useState } from 'react';
import { CountDownHookProps, CountDownTime } from 'shared-types';

export const useCountDown = (props: CountDownHookProps = {}) => {
    const { date, interval = 60, enable = true, onExpireTime, endExpireInterval = true } = { ...props };

    const [countDown, setCountDown] = useState<CountDownTime>(null);
    const countDownRef = useRef<CountDownTime>(null);
    countDownRef.current = countDown;

    useEffect(() => {
        let handlerInterval: any;
        clearInterval(handlerInterval);
        if (enable) {
            handlerInterval = setInterval(() => {
                const auxDate = countDownDate(date);
                consoleLog('useCountDown', auxDate);
                setCountDown(auxDate);
                if (auxDate.expired) {
                    if (endExpireInterval) clearInterval(handlerInterval);
                    onExpireTime?.(auxDate.expired);
                }
            }, interval * 1000);
        }
        return () => {
            clearInterval(handlerInterval);
        };
    }, [date, interval, enable, endExpireInterval]);

    return {
        countDownRef,
    };
};
