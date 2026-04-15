import React from 'react';
import { NotPermissionComponentProps } from 'shared-types';
import { NotPermissionStyles, useNotPermissionHook } from '.';
export const NotPermissionComponent = (props: NotPermissionComponentProps) => {

    const {
        title,
        message
    } = useNotPermissionHook(props)

    return (
        <div className={NotPermissionStyles.container}>
            <div className={`${NotPermissionStyles.content} shadowContent`}>
                {/* <img
                    src="/assets/no-permission.svg" // Ruta de una ilustración SVG (puedes cambiarla)
                    alt="No permission"
                    className="image"
                /> */}
                <h1 className={NotPermissionStyles.title}>{title}</h1>
                <p className={NotPermissionStyles.message}>{message}</p>
                {/* <div className="noPermission-actions">
                    <Button label="Volver" icon="pi pi-arrow-left" onClick={handleGoBack} className="p-button-secondary" />
                    <Button label="Inicio" icon="pi pi-home" onClick={handleHome} className="p-button-primary" />
                </div> */}
            </div>
        </div>
    );
}