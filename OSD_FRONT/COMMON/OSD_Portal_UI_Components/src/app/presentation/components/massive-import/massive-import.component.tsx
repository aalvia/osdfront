import React, { forwardRef, useContext, useImperativeHandle } from 'react';
import { ButtonIconPosition, DataTableActions, MassiveImportProps, MassiveImportPropsRef } from 'shared-types';
import { MassiveImportForm } from '.';
import { useSidebarContentHook } from '../../hooks';
import { DictionaryContext } from '../../providers';
import { ButtonComponent } from '../ui';

export const MassiveImportComponent = forwardRef(
    (props: MassiveImportProps, ref: React.MutableRefObject<MassiveImportPropsRef>) => {
        const {
            catalogTemplateKey,
            uploadRequest,
            enableClientSelector,
            downloadPermission,
            uploadPermission,
            handlerSubmit,
        } = props;
        const { getLabelLanguage } = useContext(DictionaryContext);

        const { textImport } = getLabelLanguage('uiComponents.massiveImport');
        const { title } = getLabelLanguage('uiComponents.massiveImport.form');

        const sidebar = useSidebarContentHook({
            onClose: () => null,
        });

        useImperativeHandle(ref, () => ({
            getSidebar: sidebar,
        }));

        const onPressAction = (action: DataTableActions) => {
            if (action === DataTableActions.create) {
                sidebar.onChangeDisplay(true, {
                    title,
                });
            }
        };

        if (uploadPermission || downloadPermission) {
            return (
                <>
                    <ButtonComponent
                        textButton={textImport}
                        rounded={false}
                        onPressButton={() => onPressAction(DataTableActions.create)}
                        icon="pi pi-upload"
                        iconPos={ButtonIconPosition.right}
                        className="btn-secondary btn-icon"
                        isText
                        container={{
                            borderRadius: 5,
                            marginRight: 5,
                        }}
                    />
                    {sidebar.renderSidebarConfirm(
                        <MassiveImportForm
                            catalogTemplateKey={catalogTemplateKey}
                            uploadRequest={uploadRequest}
                            enableClientSelector={enableClientSelector}
                            downloadPermission={downloadPermission}
                            uploadPermission={uploadPermission}
                            handlerSubmit={handlerSubmit}
                        />
                    )}
                </>
            );
        }

        return null;
    }
);
