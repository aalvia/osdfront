import React from 'react'
import { JournalDetailsStyles, useJournalDetailsHook } from '.'
import { JournalDetailsPageProps } from 'shared-types';
import { CardComponent } from 'ui_components/card.component';
import { Toolbar } from 'primereact/toolbar';
import { colors } from 'ui_components/resources.util';
import { Accordion, AccordionTab } from 'primereact/accordion';

export const JournalDetailsPage = (props: JournalDetailsPageProps) => {
    const {
        renderForm,
        renderDataTable,
        renderStartContent,
        renderHeader,
        alert,
        activeIndex,
        onTabChange
    } = useJournalDetailsHook(props)

    return (
        <div className="mainContainer">
            <Toolbar
                start={renderStartContent}
                style={{
                    backgroundColor: colors.transparent,
                    paddingLeft: 0,
                    paddingRight: 0
                }}
            />
            <CardComponent className='mainContainer'>
                <div className={`${JournalDetailsStyles.container}`}>
                    <div className="col-12 flex flex-wrap">
                        <div className="col-12 p-0">
                            <Accordion className="custom-accordion" activeIndex={activeIndex} onTabChange={onTabChange}>
                                <AccordionTab header="Header" headerClassName="journal-accordion-header">
                                    {renderForm}
                                </AccordionTab>
                            </Accordion>
                        </div>
                        <div className="col-12">
                            {renderHeader}
                        </div>
                    </div>
                    <div className="col-12" style={{ height: (activeIndex === 0) ? "50%" : "80%" }}>
                        {renderDataTable}
                    </div>
                </div>
            </CardComponent>
            {alert.renderAlert}
        </div>
    );
}