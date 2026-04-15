import { readSessionStorage, writeSessionStorage } from 'library-generic';
import { useEffect, useRef } from 'react';
import { SessionStorageKey } from 'shared-types';

const TIMEOUT_INACTIVE = Number(process.env.REACT_APP_TIMEOUT_INACTIVE_USER || 900000);

export const useIdleTimer = (callBack: () => void) => {
    const timeoutRef = useRef(null);

    const updateActivity = () => {
        const now = Date.now();
        writeSessionStorage(SessionStorageKey.lastActivity, now.toString());
    };

    const checkInactivity = () => {
        const lastActive = Number(readSessionStorage(SessionStorageKey.lastActivity) ?? Date.now());
        const timeElapsed = Date.now() - lastActive;

        if (timeElapsed >= TIMEOUT_INACTIVE) {
            const authToken = readSessionStorage(SessionStorageKey.authToken) ?? null;
            if (authToken) {
                updateActivity();
                callBack();
            }
        }
    };

    useEffect(() => {
        window.addEventListener('storage', checkInactivity);
        const interval = setInterval(checkInactivity, 1000);
        const events = ['mousemove', 'keydown', 'scroll', 'touchstart'];
        setTimeout(() => {
            events.forEach((event) => window.addEventListener(event, updateActivity));
        }, 1500);

        return () => {
            clearTimeout(timeoutRef.current);
            events.forEach((event) => window.removeEventListener(event, updateActivity));
            window.removeEventListener('storage', checkInactivity);
            clearInterval(interval);
        };
    }, [callBack]);
};
