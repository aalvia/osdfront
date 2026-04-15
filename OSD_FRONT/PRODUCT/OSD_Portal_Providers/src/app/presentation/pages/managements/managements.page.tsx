import { Toolbar } from 'primereact/toolbar';
import React from 'react';
import { CardComponent, colors } from 'ui-components';

import { useManagementsHook } from './';

const mainContainerClass = 'mainContainer';

export const ManagementsPage = () => {
    const { alert, renderForm, sidebarForm, renderDataTable, renderStartContent } = useManagementsHook();

    return (
        <div className={mainContainerClass}>
            <Toolbar
                start={renderStartContent}
                style={{
                    backgroundColor: colors.transparent,
                    paddingLeft: 0,
                    paddingRight: 0,
                }}
            />
            <CardComponent className={mainContainerClass}>{renderDataTable}</CardComponent>
            {sidebarForm.renderSidebarConfirm(renderForm, 'custom-sidebar-management')}
            {alert.renderAlert}
        </div>
    );
};
