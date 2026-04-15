import { createClient } from 'graphql-ws';
import { consoleLog, getMimeType } from 'library-generic';
import React, { useContext, useEffect, useState } from 'react';
import { AlertAction, IconFamily, NotificationAction, NotificationData, PaletteColors } from 'shared-types';
import { saveFileAs } from '../../../application';
import { colors } from '../../../domain';
import { IconComponent } from '../../components';
import { useAlertConfirmHook } from '../../hooks';
import { UserContext } from '../user';

const PROTOCOL = process.env.REACT_APP_NOTIFICATION_WS_API_PROTOCOL;
const DOMAIN = process.env.REACT_APP_NOTIFICATION_WS_API_IP_DOMAIN;
const PORT = process.env.REACT_APP_NOTIFICATION_WS_API_PORT;
const BASE_PATH = process.env.REACT_APP_NOTIFICATION_WS_API_BASE_PATH;

const client = createClient({
    url: `${PROTOCOL}://${DOMAIN}${PORT}${BASE_PATH}`,
    on: {
        connected: () => {
            consoleLog('🔌 Connected WebSocket GraphQL');
        },
        closed: (event) => {
            consoleLog('🔌 WebSocket closed:', event);
        },
    },
});

const query = `
    subscription Notifications ($user_id: UUID!) {
        notifications(user_id: $user_id)
    }
`;

const getNotifications = (prevNotifications: NotificationData[], notification: NotificationData) => {
    const auxNotifications = [...prevNotifications];
    const index = auxNotifications.findIndex(
        (item) => item?.data?.idNotification && item?.data?.idNotification === notification?.data?.idNotification
    );
    if (index !== -1) {
        auxNotifications.splice(index, 1, notification);
    } else {
        auxNotifications.push(notification);
    }
    return auxNotifications;
};

const getNotificationsClient = (prevNotifications: NotificationData[], notification: NotificationData) => {
    const auxNotifications = [...prevNotifications];
    const index = auxNotifications.findIndex(
        (item) => item?.data?.idNotification && item?.data?.idNotification === notification?.data?.idNotification
    );
    if (index === -1) {
        auxNotifications.push(notification);
    }
    return auxNotifications;
};

const actionsToNotAddNotification = [
    NotificationAction.REGENERATE_AUTH_TOKEN,
    NotificationAction.LOGOUT_USER_BY_CLIENT_DELETED,
];

const actionsToReloadPage = [NotificationAction.REGENERATE_AUTH_TOKEN, NotificationAction.REFRESH_WEB_APP];

const useNotificationProvider = () => {
    const [notifications, setNotifications] = useState<NotificationData[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [showNotifications, setShowNotifications] = useState<boolean>(false);
    const { userData, onCloseSession } = useContext(UserContext);

    const onCloseAlert = (action: AlertAction) => {
        if (action === AlertAction.confirm) {
            onCloseSession?.();
        }
    };

    const logoutAlert = useAlertConfirmHook({
        onClose: onCloseAlert,
    });

    useEffect(() => {
        const unsubscribe = connectWebsocket();

        return () => {
            unsubscribe?.();
        };
    }, [userData]);

    const connectWebsocket = () => {
        if (!userData?.userInfo?.idUser) return;
        const unsubscribe = client.subscribe(
            {
                query,
                variables: { user_id: userData?.userInfo?.idUser },
            },
            {
                next: (data) => {
                    try {
                        const notification: NotificationData = JSON.parse(data?.data?.notifications as string);
                        consoleLog('🔔 New notification:', notification);
                        if (!actionsToNotAddNotification.includes(notification?.data?.actions)) {
                            setNotifications((prev) => getNotifications(prev, notification));
                        }
                        setIsLoading(false);
                        if (notification?.data?.report?.file) {
                            downloadFile(notification);
                        }
                        onCatchNotificationAction(notification);
                    } catch (error) {
                        consoleLog(error);
                    }
                },
                error: (err) => {
                    consoleLog('❌ Error in websocket:', err);
                },
                complete: () => {
                    consoleLog('✅ Subscription completed');
                },
            }
        );
        return unsubscribe;
    };

    const downloadFile = (notification: NotificationData) => {
        if (notification?.data?.actions === NotificationAction.TEMPLATE_GENERATED) {
            handleDownloadByUrl(notification);
            return;
        }
        const base64 = notification?.data?.report?.file;
        const byteCharacters = atob(base64);
        const byteNumbers = Array.from(byteCharacters).map((c) => c.charCodeAt(0));
        const byteArray = new Uint8Array(byteNumbers);
        const type = getMimeType(notification?.data?.report?.type);
        const blob = new Blob([byteArray], { type });
        const fileName = notification?.data?.report?.fileName || 'Report';
        let timeout = 1;
        if (notification?.data?.actions === NotificationAction.REPORT_JOURNAL_GENERATED) {
            timeout = 2000;
        }
        setTimeout(() => {
            saveFileAs(blob, `${fileName}.${notification?.data?.report?.type}`);
        }, timeout);
    };

    const handleDownloadByUrl = (notification: NotificationData) => {
        const fileUrl = notification?.data?.report?.file;
        const link = document.createElement('a');
        link.href = fileUrl;
        link.download = notification?.data?.report?.fileName;
        document.body.appendChild(link);
        link.click();
        link.remove();
    };

    const getAlertData = (notification: NotificationData) => {
        const tint = colors.warning as PaletteColors;
        const alertData = {
            title: '',
            message: notification?.message,
            color: tint,
            icon: <IconComponent family={IconFamily.fontAwesome6} name="FaCircleExclamation" color={tint} size={25} />,
            extraData: {
                colorClassName: 'warning',
                enableCancel: false,
            },
            textConfirm: 'Logout',
        };
        return alertData;
    };

    const onCatchNotificationAction = (notification: NotificationData) => {
        if (notification?.data?.actions === NotificationAction.ON_MAINTENANCE) {
            const alertData = getAlertData(notification);
            alertData.title = 'System under maintenance';
            logoutAlert.onChangeDisplay(true, alertData);
        } else if (actionsToReloadPage.includes(notification?.data?.actions)) {
            setTimeout(() => {
                window.location.reload();
            }, 3000);
        } else if (notification?.data?.actions === NotificationAction.LOGOUT_USER_BY_CLIENT_DELETED) {
            const alertData = getAlertData(notification);
            alertData.title = 'Client Deleted';
            logoutAlert.onChangeDisplay(true, alertData);
            setTimeout(() => {
                onCloseSession?.();
            }, 3000);
        }
    };

    const onAddNewNotification = (notification: NotificationData) => {
        setNotifications((prev) => getNotificationsClient(prev, notification));
    };

    return {
        notifications,
        isLoading,
        showNotifications,
        logoutAlert,
        setIsLoading,
        setShowNotifications,
        setNotifications,
        onAddNewNotification,
    };
};

export default useNotificationProvider;
