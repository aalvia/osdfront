import { consoleLog } from "library-generic";
import { uniqElement } from '.';

export const changeLoadingValue = (
    prevValue: React.MutableRefObject<any>,
    setValue: React.Dispatch<React.SetStateAction<any>>,
    enableLoading: boolean = false,
    key?: any
) => {
    try {
        if (enableLoading) {
            let value: any = prevValue
            switch (typeof prevValue?.current) {
                case 'boolean':
                    value = prevValue?.current
                    setValue(value)
                    break;
                case 'object':
                    if (key && typeof prevValue.current[key] === 'boolean') {
                        setValue({ ...prevValue.current })
                    }
                    break;
                default:
                    break;
            }
        }
    } catch (error) {
        consoleLog('::::: changeLoadingValue :::::', error)
    }
}

export const changeLoadingData = (
    prevValue: React.MutableRefObject<any>,
    setValue: React.Dispatch<React.SetStateAction<any>>,
    value: boolean = false,
    key?: any
) => {
    try {
        switch (typeof prevValue?.current) {
            case 'boolean':
                setValue(value)
                break;
            case 'object':
                if (key && typeof prevValue.current[key] === 'boolean') {
                    const auxPrevValue = { ...prevValue.current }
                    auxPrevValue[key] = value
                    setValue(auxPrevValue)
                }
                break;
            default:
                break;
        }
    } catch (error) {
        consoleLog('::::: changeLoadingValue :::::', error)
    }
}

export const changePage = (
    auxPage: React.MutableRefObject<number>,
    setAuxPage: React.Dispatch<React.SetStateAction<number>>,
    reset?: boolean
) => {
    const nextPage = auxPage.current + 1
    setAuxPage(reset ? 1 : nextPage)
}

export const changeLoadingOnScrollValue = (
    prevValue: React.MutableRefObject<boolean>,
    setValue: React.Dispatch<React.SetStateAction<boolean>>,
    currentValue?: boolean
) => {
    if (currentValue !== prevValue?.current) {
        const value = !prevValue?.current
        setValue(value)
    }
}

export const updateDataList = <T, TData>(
    auxCurrentData: React.MutableRefObject<T>,
    setAuxCurrentData: React.Dispatch<React.SetStateAction<T>>,
    oldDataList: TData[],
    newDataList: TData[],
    key: any,
    itemKey = 'code'
) => {
    const auxList = [...oldDataList];
    const auxData = { ...auxCurrentData.current };
    if (auxData[key]) {
        auxData[key] = uniqElement(
            auxList.concat(newDataList.length > 0 ? newDataList : []),
            (item) => item?.[itemKey]
        );
    }
    setAuxCurrentData(auxData);
}