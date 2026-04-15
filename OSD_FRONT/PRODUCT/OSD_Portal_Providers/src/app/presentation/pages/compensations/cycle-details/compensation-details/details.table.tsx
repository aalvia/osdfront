import React from 'react';
import { CompensationDetailField, CompensationDetailsProps } from 'shared-types-product';
import { DataTableComponent } from 'ui-components';

import { MIN_TABLE_HEIGHT } from '../../../../utils';
import { useCompensationDetailsHook } from './details.hook';

export const CompensationDetailsTable = (props: CompensationDetailsProps) => {
    const { dataTableProps } = useCompensationDetailsHook(props);

    return (
        <div className="w-full flex flex-row gap-3 flex-nowrap">
            {/* A futuro dividir en 2 el espacio y colocar algo como un gráfico */}
            {/* <div className={CycleDetailsStyles.HorizontalSpacer} /> */}
            <DataTableComponent
                {...dataTableProps}
                enableSearch={false}
                enableCreatedAt={false}
                className="no-main-header"
                dataKey={CompensationDetailField.Id}
                headerRowFields={[CompensationDetailField.Id]}
                classNameContainer="mainContainer datatable-providers"
                container={{
                    zIndex: 1,
                    padding: 0,
                    paddingLeft: '55px',
                    height: MIN_TABLE_HEIGHT,
                }}
            />
        </div>
    );
};
