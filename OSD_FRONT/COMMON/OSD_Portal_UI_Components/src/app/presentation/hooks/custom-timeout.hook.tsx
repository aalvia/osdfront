import { useEffect } from "react";
import { CustomTimeoutHookProps } from "shared-types";

const DEFAULT_TIMEOUT = +process.env.REACT_APP_TIME_RELOAD_BI_EMBED_DATA

export const useCustomTimeoutHook = (props: CustomTimeoutHookProps) => {

    const {
        callback,
        cancelCallback,
        timeout = DEFAULT_TIMEOUT
    } = {...props}

    useEffect(() => {
        const handler = setInterval(() => {
            callback?.()
        }, timeout * 60 * 1000);
        return () => {
            clearTimeout(handler);
            cancelCallback?.()
        }
    }, [])

}