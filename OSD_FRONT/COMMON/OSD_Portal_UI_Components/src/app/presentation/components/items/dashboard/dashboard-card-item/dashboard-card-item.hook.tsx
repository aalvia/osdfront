import { DashboardCardItemComponentProps } from "shared-types";

export const useDashboardCardItemHook = (props: DashboardCardItemComponentProps) => {

    const {
        item
    } = {...props}

    return {
        item
    }
}