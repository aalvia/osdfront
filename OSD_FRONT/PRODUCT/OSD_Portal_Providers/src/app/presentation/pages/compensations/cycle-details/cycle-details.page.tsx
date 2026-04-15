import { Accordion, AccordionTab } from 'primereact/accordion';
import { Toolbar } from 'primereact/toolbar';
import React from 'react';
import { CycleDetailsPageProps } from 'shared-types-product';
import { CardComponent, colors } from 'ui-components';

import { CycleDetailsStyles } from './';
import { useCycleDetailsHook } from './cycle-details.hook';

const mainContainerClass = 'mainContainer';

export const CycleDetailsPage = (props: CycleDetailsPageProps) => {
    const {
        alert,
        alertMaximizable,
        showPage,
        activeIndex,
        cycleHeaderLabel,
        emptyPageMessageText,
        renderForm,
        renderHeader,
        renderDataTable,
        renderStartContent,
        renderDownloadForm,
        renderCompensationForm,
        sidebarEdit,
        sidebarDownload,
        onTabChange,
    } = useCycleDetailsHook(props);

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
            <CardComponent shadowContentClass="" className={mainContainerClass}>
                {showPage ? (
                    <>
                        <Accordion activeIndex={activeIndex} onTabChange={onTabChange}>
                            <AccordionTab header={cycleHeaderLabel} headerClassName={CycleDetailsStyles.SectionHeader}>
                                {renderForm}
                            </AccordionTab>
                        </Accordion>
                        {renderHeader}
                        {renderDataTable}
                    </>
                ) : (
                    <div className="flex flex-column justify-content-center align-items-center mt-3 mb-2 gap-2">
                        <span className={CycleDetailsStyles.SectionHeader}>{emptyPageMessageText}</span>
                        <span className={CycleDetailsStyles.SectionSubHeader}>{renderStartContent}</span>
                    </div>
                )}
            </CardComponent>
            {alert.renderAlert}
            {alertMaximizable.renderAlert}
            {sidebarEdit.renderSidebarConfirm(renderCompensationForm)}
            {sidebarDownload.renderSidebarConfirm(renderDownloadForm, 'custom-sidebar-download-compensation')}
        </div>
    );
};
