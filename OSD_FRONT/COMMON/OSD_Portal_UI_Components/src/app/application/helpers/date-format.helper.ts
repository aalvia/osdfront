import moment, { Moment } from 'moment';
import { DateField, IFormField, TypeDateFormat } from 'shared-types';

import { getIndexField } from './get-index-field.helper';

export const dateToFormatDate = (date: any, type: TypeDateFormat) => {
    let auxDate = '';
    let transformDate = '';
    let month = '';
    switch (type) {
        case TypeDateFormat.full00:
            auxDate = moment(date).calendar();
            transformDate = `${auxDate}`.replace(auxDate[0], `${auxDate[0]}`.toUpperCase());
            return transformDate;
        case TypeDateFormat.full02:
            auxDate = moment(date).calendar();
            transformDate = `${auxDate}`.replace(auxDate[0], `${auxDate[0]}`.toUpperCase());
            return transformDate.split('a la')[0];
        case TypeDateFormat.month:
            month = moment(date).format('MMM').split('.')[0];
            return month.replace(month[0], month[0].toUpperCase());
        case TypeDateFormat.day:
            return moment(date).format('DD');
        case TypeDateFormat.year:
            return moment(date).format('YY');
        case TypeDateFormat.fullYear:
            return moment(date).format('YYYY');
        case TypeDateFormat.hour:
            return moment(date).format('LT');
        case TypeDateFormat.full01:
            return moment(date).format('LL');
        case TypeDateFormat.format:
            return moment(date).format('YYYY/MM/DD');
        case TypeDateFormat.dateHour:
            return moment(date).format('DD/MM/YYYY HH:mm A');
        case TypeDateFormat.dateHour01:
            return moment(date).format('Do MMMM YYYY HH:mm A');
        case TypeDateFormat.dayMonth:
            month = moment(date).format('MMMM/DD').split('.')[0];
            return `${month.replace(month[0], month[0].toUpperCase())} of each year`;
        case TypeDateFormat.dayEachMonth:
            return `${moment(date).format('DD')} of each month`;
        case TypeDateFormat.hour1: {
            const auxDate2 = /Z/.exec(`${date}`) ? `${date}`.split('.')[0] : `${date}`;
            return moment(auxDate2).format('HH:mm A');
        }
        default:
            return moment(date).format('YYYY/MM/DD');
    }
};

export const convertDateToMomentDate = (date: Date[] | Date) => {
    let result = null;
    if (Array.isArray(date)) {
        result = date.map((d) => moment(d).toISOString());
    } else {
        result = moment(date).toISOString();
    }
    return result;
};

export const getMinAndMaxDate = () => {
    let today = new Date();
    let year = today.getFullYear();
    let minDate = new Date();
    minDate.setFullYear(year - 20);
    let maxDate = new Date();

    return {
        minDate,
        maxDate,
    };
};

export const formatDate = (date: any, format: string): string => {
    return moment(date).format(format);
};

export const stringToDate = (dateString: string, originFormat?: string): Date => {
    return moment(dateString, originFormat).toDate();
};

export const validateDates = (
    start: Date,
    end: Date,
    startDateDefaultHint?: string,
    endDateDefaultHint?: string
): Record<string, any> => {
    const values = {
        startDate: {
            date: start ? moment(start).startOf('day') : null,
            hint: startDateDefaultHint,
            valid: false,
        },
        endDate: {
            date: end ? moment(end).startOf('day') : null,
            hint: endDateDefaultHint,
            valid: false,
        },
    };

    if (start) {
        if (values.endDate.date && values.startDate.date?.isAfter?.(values.endDate.date)) {
            values.startDate.hint = 'others.invalidDates.startDate';
            values.startDate.valid = false;
        } else {
            values.startDate.valid = true;
        }
    }

    if (end) {
        if (values.startDate.date && values.endDate.date?.isBefore?.(values.startDate.date)) {
            values.endDate.hint = 'others.invalidDates.endDate';
            values.endDate.valid = false;
        } else {
            values.endDate.valid = true;
        }
    }
    return values;
};

export const dateRangeValidation = (
    field: IFormField,
    fields: IFormField[],
    getLabelLanguage: (keyPath: string) => any,
    startDateRequired: boolean = true,
    endDateRequired: boolean = true,
    startDateField: string = DateField.StartDate,
    endDateField: string = DateField.EndDate
) => {
    const [indexStartDate, indexEndDate] = getIndexField(fields, [startDateField, endDateField]);
    const defaultStartDateHint = 'uiComponents.calendar.startDateHint';
    const defaultEndDateHint = 'uiComponents.calendar.endDateHint';
    let strStartDate: string;
    let strEndDate: string;
    let currentFieldRequired: boolean;
    let currentHint: string;
    let otherFieldIndex: number;
    let otherFieldRequired: boolean;

    switch (field.field) {
        case startDateField:
            strStartDate = field.value;
            strEndDate = fields[indexEndDate].value;
            currentFieldRequired = startDateRequired;
            currentHint = defaultStartDateHint;
            otherFieldIndex = indexEndDate;
            otherFieldRequired = endDateRequired;
            break;
        case endDateField:
            strStartDate = fields[indexStartDate].value;
            strEndDate = field.value;
            currentFieldRequired = endDateRequired;
            currentHint = defaultEndDateHint;
            otherFieldIndex = indexStartDate;
            otherFieldRequired = startDateRequired;
            break;
    }

    const triggerOtherField = () => {
        // Trigger valid field on other part of the range
        if (!fields[otherFieldIndex].valid) {
            const isValid = !otherFieldRequired || fields[otherFieldIndex].value;
            fields[otherFieldIndex].valid = isValid;
            fields[otherFieldIndex].dirty = !isValid;
        }
        fields[otherFieldIndex].required = otherFieldRequired;
    };

    if (!strStartDate || !strEndDate) {
        triggerOtherField();
        const isValid = !currentFieldRequired || field.value;
        field.valid = isValid;
        field.dirty = !isValid;
        field.hint = getLabelLanguage(currentHint);
        field.required = currentFieldRequired;
        return field;
    }

    const startDate = moment(strStartDate);
    const endDate = moment(strEndDate);

    const isValidSelection = startDate.isBefore(endDate);

    if (isValidSelection) {
        triggerOtherField();
    } else {
        switch (field.field) {
            case startDateField:
                currentHint = 'others.invalidDates.startDate';
                break;
            case endDateField:
                currentHint = 'others.invalidDates.endDate';
                break;
        }
    }

    field.hint = getLabelLanguage(currentHint);
    field.valid = isValidSelection;
    field.dirty = !isValidSelection;
    field.required = currentFieldRequired || !isValidSelection; // Workaround: Hints only show when required <HintComponent />
    return field;
};

export const calculateDaysInRange = (
    startDate: string | Date | Moment,
    endDate: string | Date | Moment,
    includedDaysOfWeek: (number | string)[]
): Record<string, number> => {
    const start = moment(startDate).startOf('day');
    const end = moment(endDate).startOf('day');

    const ordered = Array.from(new Set(includedDaysOfWeek.map(Number).filter((d) => !Number.isNaN(d))));

    const counts: Record<string, number> = {};
    for (const d of ordered) {
        counts[String(d)] = 0;
    }

    let cur = start.clone();
    while (cur.isSameOrBefore(end, 'day')) {
        const dow = cur.day();
        if (counts.hasOwnProperty(String(dow))) counts[String(dow)] += 1;
        cur.add(1, 'day');
    }

    return counts;
};

export const distributeValueWithRoundingAdjustment = (
    totalValue: number,
    dayCounts: Record<string, number>
): Record<string, number> => {
    const keys = Object.keys(dayCounts);
    const totalOccurrences = keys.reduce((s, k) => s + (dayCounts[k] || 0), 0);
    if (totalOccurrences === 0) return {};

    const totalCents = Math.round(totalValue * 100);

    const proportional = keys.map((key) => {
        const count = dayCounts[key] || 0;
        return { key, count, raw: (count / totalOccurrences) * totalCents };
    });

    let used = 0;
    const floored = proportional.map((p) => {
        const base = Math.floor(p.raw);
        used += base;
        return { key: p.key, base, remainder: p.raw - base };
    });

    let leftover = totalCents - used;

    floored.sort((a, b) => {
        if (b.remainder !== a.remainder) return b.remainder - a.remainder;
        return Number(a.key) - Number(b.key);
    });

    for (let i = 0; i < leftover; i++) {
        floored[i].base += 1;
    }

    const result: Record<string, number> = {};
    for (const k of keys) {
        const f = floored.find((x) => x.key === k);
        result[k] = (f ? f.base : 0) / 100;
    }

    return result;
};

export const distributePerDate = (
    dayTotals: Record<string, number>,
    dayCounts: Record<string, number>
): Record<string, number> => {
    const result: Record<string, number> = {};

    for (const day of Object.keys(dayTotals)) {
        const total = dayTotals[day];
        const count = dayCounts[day];

        if (count === 0) {
            result[day] = 0;
        } else {
            result[day] = +(total / count).toFixed(2);
        }
    }

    return result;
};

export const mapDayValuesToString = (dayMap: Record<string, number>): string => {
    return Object.entries(dayMap)
        .map(([key, value]) => `${key}:${value}`)
        .join('|');
};
