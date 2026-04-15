import { ProgressSpinner } from 'primereact/progressspinner';
import React, { useContext, useMemo } from 'react';
import { IconFamily, NotificationAction, NotificationData } from 'shared-types';
import { NotificationAction as ProductNotificationAction } from 'shared-types-product';

import { colors } from '../../../../domain';
import { NotificationContext } from '../../../providers';
import { ButtonComponent } from '../buttons';
import { IconComponent } from '../icon';
import { NotificationsStyles } from './';

const actionsSpinner = new Set([
    NotificationAction.GENERATING_REPORT,
    NotificationAction.UPDATING_POWER_BI,
    NotificationAction.GENERATING_JOURNAL_REPORT,
    ProductNotificationAction.PROVIDERS_GENERATING_CYCLE,
    NotificationAction.IMPORTING_DATA,
    NotificationAction.GENERATING_GOAL_REPORT,
    NotificationAction.GENERATING_TEMPLATE,
]);

const reportGenerateActions = new Set([
    NotificationAction.REPORT_GENERATED,
    NotificationAction.REPORT_JOURNAL_GENERATED,
    NotificationAction.GOAL_REPORT_GENERATED,
    NotificationAction.TEMPLATE_GENERATED,
]);

export const useNotificationsHook = () => {
    const { notifications, setNotifications } = useContext(NotificationContext);

    const renderNotifications = useMemo(() => {
        return (
            <div className={NotificationsStyles.notificationList}>
                <div className={`col-12 flex justify-content-between align-items-center ${NotificationsStyles.header}`}>
                    <div className="">
                        <span>Notifications</span>
                    </div>
                    <div className="">
                        <ButtonComponent
                            textButton="Clear All"
                            className="btn-white"
                            rounded={false}
                            onPressButton={() => setNotifications([])}
                            container={{ padding: 5 }}
                        />
                    </div>
                </div>
                <div className={`${NotificationsStyles.content}`}>
                    {notifications.length === 0 ? (
                        <div className="col-12 flex justify-content-center">
                            <span>No notifications to show</span>
                        </div>
                    ) : (
                        notifications.map((notification, index) => (
                            <div
                                key={`${notification?.statusCode}-${index}`}
                                className={NotificationsStyles.notificationItem}
                            >
                                {actionsSpinner.has(notification?.data?.actions) ? (
                                    <ProgressSpinner
                                        style={{ width: '15px', height: '15px', margin: '0 10px' }}
                                        strokeWidth="5"
                                        animationDuration=".5s"
                                        className="custom-progress-spinner"
                                    />
                                ) : (
                                    <NotificationIcon notification={notification} />
                                )}
                                <span>{notification?.message}</span>
                            </div>
                        ))
                    )}
                </div>
            </div>
        );
    }, [notifications]);

    return {
        renderNotifications,
    };
};

interface NotificationIconProps {
    notification: NotificationData;
}

export const NotificationIcon = ({ notification }: NotificationIconProps) => {
    if (reportGenerateActions.has(notification?.data?.actions)) {
        return <IconComponent color={colors.green} family={IconFamily.ion5} name="IoDocumentAttachOutline" />;
    } else if (
        [
            NotificationAction.POWER_BI_UPDATED,
            ProductNotificationAction.PROVIDERS_GENERATED_CYCLE,
            NotificationAction.COMPLETED_MASSIVE,
        ].includes(notification?.data?.actions)
    ) {
        return <IconComponent color={colors.green} family={IconFamily.ion5} name="IoCheckmarkCircleSharp" />;
    } else if (
        [
            NotificationAction.REPORT_GENERATE_ERROR,
            ProductNotificationAction.PROVIDERS_KPIS_NO_DATA,
            ProductNotificationAction.PROVIDERS_NO_DATA,
            NotificationAction.FAILED_MASSIVE,
        ].includes(notification?.data?.actions)
    ) {
        return <IconComponent color={colors.warning} family={IconFamily.ion5} name="IoInformationCircleSharp" />;
    }
    return <IconComponent color={colors.secondary} family={IconFamily.ion5} name="IoAlertCircle" />;
};
