import React, { useContext, useRef } from 'react'
import { NotificationsStyles, useNotificationsHook } from '.'
import { FaBell } from 'react-icons/fa6';
import { NotificationContext } from '../../../providers';
import { colors } from '../../../../domain';
import { useOutsideAlerter } from '../../../hooks';

export const NotificationsComponent = () => {
    const { renderNotifications } = useNotificationsHook()
    const {
        notifications,
        showNotifications,
        setShowNotifications
    } = useContext(NotificationContext)
    const wrapperRef = useRef(null);
    useOutsideAlerter(wrapperRef, () => setShowNotifications(false));

    return ( 
        <div className={NotificationsStyles.notificationContainer} ref={wrapperRef}>
            <button
                onClick={() => setShowNotifications(!showNotifications)}
                className={NotificationsStyles.notificationButton}
                >
                <FaBell 
                    size={24} 
                    color={colors.secondary} // Cambia el color si hay nuevas notificaciones
                />
                {notifications.length > 0 && (
                    <span className={NotificationsStyles.notificationBadge}>{notifications.length}</span>
                )}
            </button>
            {
                showNotifications &&
                <div>
                    {renderNotifications}
                </div> 
            }
        </div>
    );
}