import React, { createContext, useMemo } from 'react';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { ToastContextProps } from 'shared-types';
import { useToastHook } from '.';

const ToastContext = createContext({} as ToastContextProps);

const ToastProvider = (props: any) => {

    const {
        showToast,
        hideToast,
        clearToast
    } = useToastHook()

    const values: ToastContextProps = useMemo(() => ({
        showToast,
        hideToast,
        clearToast
    }), [])

    return (
        <ToastContext.Provider
            value={values}
        >
            <ToastContainer />
            {props.children}
        </ToastContext.Provider>
    )
}

export {
    ToastContext,
    ToastProvider
};
