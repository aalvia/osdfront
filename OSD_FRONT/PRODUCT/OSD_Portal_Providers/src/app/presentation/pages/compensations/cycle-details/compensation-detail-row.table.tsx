import React from 'react';
import { CompensationDetailRowProps } from 'shared-types-product';

import { useCompensationDetailRowHook } from './compensation-detail-row.hook';
import { CompensationDetailsHeadersTable } from './compensation-details/headers.table';

export const CompensationDetailRow = (props: CompensationDetailRowProps) => {
    const { cycleData, compensationData, renderBodyValue, isTrueUpCycle } = props;
    const { renderHeader, renderFooter } = useCompensationDetailRowHook(props);

    return (
        <>
            {renderHeader}
            <CompensationDetailsHeadersTable
                cycleData={cycleData}
                compensationData={compensationData}
                renderBodyValue={renderBodyValue}
                isTrueUpCycle={isTrueUpCycle}
            />
            {renderFooter}
        </>
    );
};
