import { NotificationAction } from '.';

export interface FileReport {
    file: string;
    type: string;
    fileName: string;
}

export interface NotificationData {
    statusCode?: string;
    message?: string;
    data?: {
        report?: FileReport;
        actions?: NotificationAction;
        idNotification?: string;
        userId?: string;
    };
}

export interface NotificationContextProps {
    notifications: NotificationData[];
    isLoading: boolean;
    showNotifications: boolean;
    setIsLoading: (value: boolean) => void;
    setShowNotifications: (value: boolean) => void;
    setNotifications: (value: NotificationData[]) => void;
    onAddNewNotification: (notification: NotificationData) => void;
}
