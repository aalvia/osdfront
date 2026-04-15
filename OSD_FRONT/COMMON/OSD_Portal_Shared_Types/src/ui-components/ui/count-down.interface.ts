export interface CountDownHookProps {
    date?: DateValue;
    onExpireTime?: (expiredTime?: boolean) => any;
    interval?: number;
    enable?: boolean;
    endExpireInterval?: boolean;
}

export interface DateValue {
    startDate: string;
    endDate: string;
}

export interface CountDownTime {
    months: number;
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
    expired: boolean;
}
