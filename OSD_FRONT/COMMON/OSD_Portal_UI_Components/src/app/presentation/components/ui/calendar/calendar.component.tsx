import { Calendar } from 'primereact/calendar';
import React from 'react';
import { CalendarComponentProps, IconFamily } from 'shared-types';

import { ButtonComponent } from '../buttons';
import { IconComponent } from '../icon';
import { CalendarStyles, useCalendarHook } from './';

export const CalendarComponent = (props: CalendarComponentProps) => {
    const { enabledDates, calendarProps, calendarFieldRef, calendarRef, canClear, onChange } = useCalendarHook(props);

    return (
        <div className={CalendarStyles.calendarWrapper}>
            <Calendar
                id={calendarFieldRef?.current?.field}
                inputId={calendarFieldRef?.current?.field}
                ref={calendarRef}
                panelClassName="shadowContent"
                onChange={(e) => onChange(e?.value)}
                value={calendarFieldRef?.current?.value}
                disabled={calendarFieldRef?.current?.disabled}
                placeholder={calendarFieldRef?.current?.placeholder}
                className={CalendarStyles.calendar}
                inputClassName={canClear ? CalendarStyles.calendarWithClear : null}
                enabledDates={enabledDates}
                panelStyle={{ borderRadius: 5 }}
                {...calendarProps}
            />
            {canClear && (
                <ButtonComponent
                    isText
                    rounded={true}
                    onPressButton={() => onChange()}
                    className={`btn-secondary btn-icon ${CalendarStyles.clearButton}`}
                    icon={<IconComponent family={IconFamily.feather} name="FiX" size={20} />}
                    container={{
                        borderRadius: 50,
                    }}
                />
            )}
        </div>
    );
};
