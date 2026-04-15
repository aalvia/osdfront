import { Toolbar } from 'primereact/toolbar';
import React from 'react';
import { CardComponent, colors } from 'ui-components';

import { useCyclesHook } from './cycles.hook';

const mainContainerClass = 'mainContainer';

export const CyclesPage = () => {
    const {
        alert,
        alertMaximizable,
        sidebar,
        goToDetail,
        renderForm,
        renderDetails,
        cyclesDataTable,
        renderEndContent,
        renderStartContent,
    } = useCyclesHook();

    if (goToDetail) {
        return renderDetails;
    }

    return (
        <div className={mainContainerClass}>
            <Toolbar
                start={renderStartContent}
                end={renderEndContent}
                style={{
                    backgroundColor: colors.transparent,
                    paddingLeft: 0,
                    paddingRight: 0,
                }}
            />
            <CardComponent className={mainContainerClass}>{cyclesDataTable}</CardComponent>
            {alert.renderAlert}
            {alertMaximizable.renderAlert}
            {sidebar.renderSidebarConfirm(renderForm, 'custom-sidebar-cycle-form')}
        </div>
    );
};
