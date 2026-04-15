import { Accordion, AccordionTab } from 'primereact/accordion';
import React, { useMemo, useState } from 'react';
import { OsCodeData } from 'shared-types';
import { OsCodeForm } from '.';

interface CodesSectionProps {
    data: OsCodeData,
    callBack?: () => void
}

export const CodesSection = ({ data, callBack }: CodesSectionProps) => {
    const [activeIndex, setActiveIndex] = useState(null);

    const onTabChange = (e) => {
        setActiveIndex(e.index)
    }

    const header = useMemo(() => {
        const name = data.codes.join(', ');
        return name
    }, [data])

    return (
        <Accordion className="custom-accordion" activeIndex={activeIndex} onTabChange={onTabChange}>
            <AccordionTab header={header}>
                <OsCodeForm
                    data={data}
                    callBack={callBack}
                    setActiveIndex={setActiveIndex} />
            </AccordionTab>
        </Accordion>
    );
}
