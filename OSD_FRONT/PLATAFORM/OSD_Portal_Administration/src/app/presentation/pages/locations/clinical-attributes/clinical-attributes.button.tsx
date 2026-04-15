import React, { useState } from 'react';
import { ButtonIconPosition, DataTableActions, LocationData } from 'shared-types';
import { ButtonComponent } from 'ui_components/button.component';
import { useClinicalAttributesFormHook } from '.';

interface ClinicalAttributesButtonProps {
    itemSelected?: LocationData
}

export const ClinicalAttributesButton = ({ itemSelected }: ClinicalAttributesButtonProps) => {
    const [attributesSidebarAction, setAttributesSidebarAction] = useState<DataTableActions>(null)
    const { attributesSidebar, renderAttributesForm } = useClinicalAttributesFormHook({
        sidebarAction: attributesSidebarAction,
        locationSelected: itemSelected,
        setSidebarAction: setAttributesSidebarAction
    });

    return (
        <div className="flex justify-content-end">
            <ButtonComponent
                rounded={false}
                isText={true}
                textButton="Clinical Attributes"
                onPressButton={() => setAttributesSidebarAction(DataTableActions.create)}
                icon='pi pi-plus'
                iconPos={ButtonIconPosition.left}
                className='btn-secondary btn-icon'
                container={{
                    borderRadius: 3.5,
                    paddingLeft: 0,
                    paddingRight: 0,
                    paddingBottom: 13.5,
                    paddingTop: 13.5,
                    marginBottom: 'auto'
                }}
            />
            {
                attributesSidebar.renderSidebarConfirm(
                    renderAttributesForm,
                    'custom-advance-sidebar'
                )
            }
        </div>
    );
}
