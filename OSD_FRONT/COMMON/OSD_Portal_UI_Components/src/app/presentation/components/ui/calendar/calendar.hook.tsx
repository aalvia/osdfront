import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
    CalendarComponentProps,
    CalendarFieldConfig,
    CalendarHourFormat,
    CalendarIconPos,
    CalendarMode,
    CalendarViewType,
    IconFamily,
    IFormField,
} from 'shared-types';

import { colors } from '../../../../domain';
import { IconComponent } from '../icon';

export const useCalendarHook = (props: CalendarComponentProps) => {
    const { field, onChangeValue } = { ...props };

    const { config = {} } = { ...field };
    const { calendar = {} } = { ...config };

    const getCalendarProps = ({
        selectionMode = CalendarMode.single,
        dateFormat = 'yy-mm-dd',
        showTime = false,
        hourFormat = CalendarHourFormat.complete,
        timeOnly = false,
        minDate = undefined,
        maxDate = undefined,
        disabledDates = undefined,
        disabledDays = undefined,
        readOnlyInput = true,
        showButtonBar = false,
        numberOfMonths = 1,
        headerTemplate = undefined,
        footerTemplate = undefined,
        view = CalendarViewType.date,
        showIcon = true,
        icon = <IconComponent color={colors.white} family={IconFamily.ion5} name="IoCalendarOutline" />,
        iconPos = CalendarIconPos.right,
        maxDateCount = Infinity,
        dateTemplate,
        stepMinute = 1,
    }: CalendarFieldConfig) => ({
        selectionMode,
        dateFormat,
        showTime,
        hourFormat,
        timeOnly,
        minDate,
        maxDate,
        disabledDates,
        disabledDays,
        readOnlyInput,
        showButtonBar,
        numberOfMonths,
        headerTemplate,
        footerTemplate,
        view,
        showIcon,
        icon,
        iconPos,
        maxDateCount,
        dateTemplate,
        stepMinute,
    });

    const calendarProps = getCalendarProps(calendar);

    const [calendarField, setCalendarField] = useState<IFormField>(null);
    const calendarFieldRef = useRef<IFormField>(null);
    calendarFieldRef.current = calendarField;
    const calendarRef = useRef(null);

    useEffect(() => {
        setCalendarField({ ...field });
    }, [field, field?.value]);

    const onChange = (value?: any) => {
        let auxField = { ...calendarFieldRef.current };
        if (!auxField?.readonly) {
            auxField.value = value;
            auxField.dirty = true;
            auxField.valid = !!auxField.value;
            if (auxField?.customValidation) {
                auxField = auxField.customValidation(auxField);
            }
            onChangeValue?.(auxField);
            setCalendarField(auxField);
            setTimeout(() => {
                const input = calendarRef.current?.getInput?.();
                input?.blur();
            }, 300);
        }
    };

    const enabledDates = useMemo(() => {
        if (calendarField?.readonly) {
            return calendarField.value ? [calendarField.value as Date] : [];
        }
    }, [calendarField?.readonly, calendarField?.value]);

    const canClear = useMemo(() => {
        return (
            calendarFieldRef?.current?.value && !calendarFieldRef?.current?.disabled && !calendarFieldRef?.current?.readonly
        );
    }, [calendarFieldRef?.current?.value, calendarFieldRef?.current?.disabled, calendarFieldRef?.current?.readonly]);

    return {
        enabledDates,
        calendarProps,
        calendarFieldRef,
        calendarRef,
        canClear,
        onChange,
    };
};
