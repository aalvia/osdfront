import React, { useEffect, useMemo, useState } from "react";
import { ElementIteration, IFormField, PickListComponentProps } from "shared-types";

export const usePickListHook = (props: PickListComponentProps) => {
    const {
        field,
        onChangeValue
    } = props;

    const [source, setSource] = useState([]);
    const [target, setTarget] = useState([]);
    const [pickListField, setPickListField] = useState<IFormField>({ ...field })

    useEffect(() => {
        setPickListField({ ...field })
    }, [
        field,
        field?.value,
        field?.extraData?.data,
        props
    ]);

    useEffect(() => {
        setTarget(pickListField?.value);
    }, [pickListField?.value]);

    useEffect(() => {
        setSource(field?.extraData?.data);
    }, [field?.extraData?.data]);

    const onChange = (event) => {
        setSource(event.source);
        setTarget(event.target);
        const auxField = { ...pickListField }
        auxField.value = [...event.target]
        auxField.dirty = true;
        auxField.valid = event.target?.length > 0;
        onChangeValue?.(auxField)
        setPickListField(auxField)
    };

    const itemTemplate = (item: ElementIteration) => {
        return (
            <div className="flex-1 flex flex-column">
                <span>{item.name}</span>
            </div>
        );
    }

    const disabled = useMemo(() => {
        return pickListField?.disabled
    }, [
        pickListField?.disabled
    ])

    return {
        dataKey: field?.config?.picklist?.dataKey || 'code',
        source,
        target,
        disabled,
        onChange,
        itemTemplate
    }
}