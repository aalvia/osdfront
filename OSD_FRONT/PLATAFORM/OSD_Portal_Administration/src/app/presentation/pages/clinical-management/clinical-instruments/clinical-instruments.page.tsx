import React from 'react'
import { ClinicalInstrumentsStyles, useClinicalInstrumentsHook } from '.'
import { CardComponent } from 'ui_components/card.component';
import { colors } from 'ui_components/resources.util';
import { Toolbar } from 'primereact/toolbar';

export const ClinicalInstrumentsPage = (props) => {
    const {
        renderEndContent,
        renderTable,
        sidebar,
        renderForm
    } = useClinicalInstrumentsHook()

    return (
        <div className="mainContainer">
            <Toolbar
                end={renderEndContent}
                style={{
                    backgroundColor: colors.transparent,
                    paddingLeft: 0,
                    paddingRight: 0
                }}
            />
            <CardComponent className='mainContainer'>
                <div className={`${ClinicalInstrumentsStyles.container}`}>
                    {renderTable}
                </div>
            </CardComponent>
            {
                sidebar.renderSidebarConfirm(
                    renderForm
                )
            }
        </div> 
    );
}