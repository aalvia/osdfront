import React, { createContext, useMemo } from 'react';
import { NotificationContextProps } from 'shared-types';
import useNotificationProvider from './notification.hook';

const NotificationContext = createContext({} as NotificationContextProps);

const NotificationProvider = (props: any) => {
    const {
        notifications,
        isLoading,
        showNotifications,
        logoutAlert,
        setIsLoading,
        setShowNotifications,
        setNotifications,
        onAddNewNotification,
    } = useNotificationProvider();

    const values: NotificationContextProps = useMemo(
        () => ({
            notifications,
            isLoading,
            showNotifications,
            setIsLoading,
            setShowNotifications,
            setNotifications,
            onAddNewNotification,
        }),
        [notifications, isLoading, showNotifications]
    );

    return (
        <NotificationContext.Provider value={values}>
            {props.children}
            {logoutAlert.renderAlert}
        </NotificationContext.Provider>
    );
};

export { NotificationContext, NotificationProvider };
