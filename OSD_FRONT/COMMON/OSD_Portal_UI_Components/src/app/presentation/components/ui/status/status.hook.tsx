import { useMemo } from "react";
import { colors } from "../../../../domain";
import { StatusType } from "shared-types";

export const useStatusHook = (props) => {

    const {
        value,
        className
    } = props;

    const statusClass = useMemo(() => {
        return `status_${value?.toLowerCase()}`;
    }, [value]);

    const color = useMemo(() => {
        let auxColor = colors.secondary
        switch (value) {
            case StatusType.active:
                auxColor = colors.pastelGreen
                break;
            case StatusType.inactive:
                auxColor = colors.buddhaGold
                break;
            case StatusType.deleted:
                auxColor = colors.carnation
                break;
            case StatusType.notAuthenticated:
                auxColor = colors.carnation
                break;
            case StatusType.authenticated:
                auxColor = colors.pastelGreen
                break;
            default:
                break;
        }
        return auxColor
    }, [
        value
    ])

    return {
        statusClass,
        value,
        className,
        color
    }
}