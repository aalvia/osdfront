import { Button } from 'primereact/button';
import React, { useContext, useEffect, useMemo, useRef, useState } from 'react';
import { consoleLog } from 'services/console-log.helper';
import { ElementIteration, GenericResponse, NavigationPage, PaletteColors, ResponseCodeDB, UserProfileType } from 'shared-types';
import { useActivePermission } from 'ui_components/active-permission.hook';
import { useAlertConfirmHook } from 'ui_components/alert-confirm.hook';
import { AuthenticationFactorComponent } from 'ui_components/authentication-factor.hook';
import { CardComponent } from 'ui_components/card.component';
import { ClientContext } from 'ui_components/client.provider';
import { ImageComponent } from 'ui_components/image.component';
import { PortalContext } from 'ui_components/portal.provider';
import { ReportContext } from 'ui_components/report.provider';
import { colors } from 'ui_components/resources.util';
import { PowerBIStyles } from '.';
import { Tooltip } from 'primereact/tooltip';

export const ClientSelectorSection = () => {

    const {
        hasPermissionProfile
    } = useActivePermission()

    const {
        clientItems,
        selectedClient,
        showReportSelector,
        onChangeSelectedClient,
        setShowReportSelector,
        setClientSectionShown
    } = useContext(ClientContext)

    const {
        selectedModuleRef
    } = useContext(PortalContext)

    const {
        reportItems,
        reportData,
        selectedReport,
        onChangeSelectedReport
    } = useContext(ReportContext)

    const [displayAlert, setDisplayAlert] = useState(false)
    const reportSectionRef = useRef<HTMLDivElement>(null);


    const onCloseAlertFactor = () => {
        setDisplayAlert(false)
    }

    const alertFactor = useAlertConfirmHook({
        onClose: onCloseAlertFactor
    })

    useEffect(() => {
        setClientSectionShown(true);

        return () => {
            setClientSectionShown(false);
        }

    }, []);

    useEffect(() => {
        if (selectedClient?.code) {
            setShowReportSelector(true)
        }
    }, [selectedClient])

    useEffect(() => {
        if (showReportSelector && !reportData?.loadingsRef?.current?.find) {
            setTimeout(() => {
                reportSectionRef?.current?.scrollIntoView?.({ behavior: 'smooth' });
            }, 500);
        }
    }, [
        showReportSelector,
        reportSectionRef.current,
        reportData?.loadingsRef?.current?.find
    ]);

    const onHandlerSubmit = (result: GenericResponse) => {
        const data = alertFactor.onGetAlertData()
        const success = result.status === ResponseCodeDB.success
        if (success) {
            consoleLog('onHandlerSubmit', data)
            data?.extraData?.action?.()
            alertFactor.onChangeDisplay(false)
            onCloseAlertFactor()
        }
    }

    const onConfirmSelectClient = (item: ElementIteration) => {
        if (selectedClient?.code === item?.code) return null;
        if (showReportSelector) setShowReportSelector(false)
        reportData.setData(null)
        const tint = colors.warning as PaletteColors
        alertFactor.onChangeDisplay(true, {
            message: <AuthenticationFactorComponent onHandlerSubmit={onHandlerSubmit} action={displayAlert} />,
            color: tint,
            extraData: {
                colorClassName: 'warning',
                action: () => onChangeSelectedClient(item),
                enableConfirm: false,
                enableCancel: false,
                enableClose: true
            }
        });
        setDisplayAlert(true);
    }

    const isDashboard = useMemo(() => {
        return selectedModuleRef?.current?.extraData?.url === NavigationPage.dashboard
    }, [
        selectedModuleRef?.current
    ]);

    const renderClients = useMemo(() => {
        if (!isDashboard) return null
        let permission = hasPermissionProfile([UserProfileType.OSDBI, UserProfileType.OSDMK])
        if (!permission) return null
        if (clientItems.length <= 0) return null
        let items = []
        if (clientItems.length > 0) {
            items = clientItems.map(item => {
                return (
                    <div className={PowerBIStyles.elementContainer} key={item.code}>
                        <ClientItem
                            client={item}
                            onClick={() => onConfirmSelectClient(item)}
                            selectedClient={selectedClient} />
                    </div>
                )
            })
        }
        return items;
    }, [
        selectedClient,
        clientItems,
        isDashboard
    ]);

    const renderReports = useMemo(() => {
        if (!isDashboard || !showReportSelector) return null
        let permission = hasPermissionProfile([UserProfileType.OSDBI, UserProfileType.OSDMK])
        if (!permission) return null
        if (clientItems.length <= 0) return null
        if (reportItems.length <= 0) return null
        if (!selectedClient?.code) return null
        let items = []
        if (clientItems.length > 0) {
            items = reportItems.map(item => {
                return (
                    <div className="p-2 " key={item.code}>
                        <ReportItem
                            report={item}
                            onClick={() => onChangeSelectedReport(item)} />
                    </div>
                )
            })
        }
        return items;
    }, [
        selectedClient,
        selectedReport,
        reportItems,
        clientItems,
        selectedModuleRef?.current?.code,
        showReportSelector,
        isDashboard
    ]);

    return (
        <CardComponent className='mainContainer mb-2'>
            <div className={`${PowerBIStyles.client_container}`}>
                <div style={{
                    marginTop: 'auto',
                    marginBottom: 'auto'
                }} className="flex-column justify-content-center align-items-center">
                    {
                        (renderClients && renderClients.length > 0) &&
                        <div className="align-items-center">
                            <h2>Select a client</h2>
                            <div className="grid justify-content-center">
                                {renderClients}
                            </div>
                        </div>
                    }
                    <div ref={reportSectionRef} className="align-items-center mt-4">
                        {
                            (renderReports && renderReports.length > 0) &&
                            <>
                                <div style={Styles.reportContainer}>
                                    <h2 style={Styles.reportTitle}>
                                        <span style={Styles.reportTitleText}>
                                            Available Reports
                                        </span>
                                    </h2>
                                    <div style={Styles.reportTitleLine1}></div>
                                    <div style={Styles.reportTitleLine2}></div>
                                </div>
                                <div className="grid" style={Styles.reportGrid}>
                                    {renderReports}
                                </div>
                            </>
                        }
                    </div>
                </div>
            </div>
            {alertFactor.renderAlert}
        </CardComponent>
    );
}

interface ClientItemProps {
    client?: ElementIteration;
    selectedClient: ElementIteration;
    onClick?: (item: any) => void;
}

const ClientItem = ({ client, selectedClient, onClick }: ClientItemProps) => {

    return (
        <CardComponent className={`w-full flex justify-content-center align-items-center bg-white ${client?.code === selectedClient?.code ? PowerBIStyles.active : ''}`}>
            <Button onClick={onClick} className={`${PowerBIStyles.button_client} text-left w-full flex flex-wrap justify-content-center align-items-center btn-transparent`}>
                <div className={`${PowerBIStyles.card_header}`}>
                    <div className="col-12 flex flex-wrap items-center justify-content-center">
                        <ImageComponent
                            width='64'
                            height='64'
                            style={{ objectFit: "contain" }}
                            source={`${client?.extraData?.logo}`}
                        />
                    </div>
                    <div className="col-12">
                        <div className="flex flex-column">
                            <span className={`font-bold text-base ${PowerBIStyles.client_name}`} title={client.name}>{client.name}</span>
                            {client.extraData?.email && (
                                client.extraData.email.length > 21 ? (
                                    <>
                                        <span className="overflow-hidden text-overflow-ellipsis white-space-nowrap" 
                                              style={{ maxWidth: '100%', display: 'block' }}
                                              data-pr-tooltip={client.extraData.email}
                                              data-pr-position="bottom">
                                            {`${client.extraData.email.substring(0, 24)}...`}
                                        </span>
                                        <Tooltip target="[data-pr-tooltip]" position="bottom" />
                                    </>
                                ) : (
                                    <span className="overflow-hidden text-overflow-ellipsis white-space-nowrap" 
                                          style={{ maxWidth: '100%', display: 'block' }}>
                                        {client.extraData.email}
                                    </span>
                                )
                            )}
                        </div>
                        {
                            (client.extraData?.reports > 0) &&
                            <p><span className="font-bold">Reports:</span> {client.extraData?.reports}</p>
                        }
                    </div>
                </div>
            </Button>
        </CardComponent>
    );
}

interface ReportItemProps {
    report?: ElementIteration;
    onClick?: (item: any) => void
}

const ReportItem = ({ report, onClick }: ReportItemProps) => {
    const { code, name } = report ?? {};
    const [isSelected, setIsSelected] = useState(false);

    // Función para obtener el gradiente según el código del reporte
    const getGradientColors = (code: string | number | undefined) => {
        // Usar el código del reporte para determinar el color de forma determinista
        if (!code) return { from: '#374151', to: '#1f2937' };

        const codeStr = code.toString();
        const lastChar = codeStr.charAt(codeStr.length - 1);
        const num = parseInt(lastChar, 16) || 0;

        switch (num % 6) {
            case 0: return { from: '#3b82f6', to: '#4f46e5' };
            case 1: return { from: '#a855f7', to: '#db2777' };
            case 2: return { from: '#2dd4bf', to: '#10b981' };
            case 3: return { from: '#4ade80', to: '#059669' };
            case 4: return { from: '#fb923c', to: '#dc2626' };
            case 5: return { from: '#ef4444', to: '#e11d48' };
            default: return { from: '#374151', to: '#1f2937' };
        }
    };

    const handleClick = (event: any) => {
        event?.preventDefault?.();
        setIsSelected(true);
        if (onClick) onClick(report);
    };

    const gradientColors = getGradientColors(code);

    return (
        <Button
            onClick={handleClick}
            className="p-button-text"
            style={Styles.getButtonStyle(isSelected)}
            title={name}
            onMouseOver={(e) => {
                if (!isSelected) {
                    // Mostrar el gradiente
                    const gradient: HTMLElement = e.currentTarget.querySelector('.gradient');
                    gradient.style.opacity = '1';

                    // Cambiar el color del texto a blanco
                    const title = e.currentTarget.querySelector('h3') as HTMLElement;
                    if (title) title.style.color = '#ffffff';

                    const viewReport: HTMLElement = e.currentTarget.querySelector('div[data-view-report]');
                    if (viewReport) viewReport.style.color = 'rgba(255, 255, 255, 0.8)';

                    const icon: HTMLElement = e.currentTarget.querySelector('.pi-file-pdf');
                    if (icon) icon.style.color = '#ffffff';
                }
            }}
            onMouseOut={(e) => {
                if (!isSelected) {
                    // Ocultar el gradiente
                    const gradient: HTMLElement = e.currentTarget.querySelector('.gradient');
                    gradient.style.opacity = '0';

                    // Restaurar el color del texto
                    const title = e.currentTarget.querySelector('h3') as HTMLElement;
                    if (title) title.style.color = '#1f2937';

                    const viewReport: HTMLElement = e.currentTarget.querySelector('div[data-view-report]');
                    if (viewReport) viewReport.style.color = '#6b7280';

                    const icon: HTMLElement = e.currentTarget.querySelector('.pi-file-pdf');
                    if (icon) icon.style.color = '#4b5563';
                }
            }}
        >
            {/* Fondo con gradiente */}
            <div className="gradient" style={Styles.getGradientStyle(gradientColors, isSelected)}></div>

            {/* Contenido */}
            <div style={Styles.contentStyle}>
                {/* Ícono */}
                <div style={Styles.getIconContainerStyle(isSelected)}>
                    <i className="pi pi-file-pdf" style={Styles.getIconStyle(isSelected)}></i>
                </div>

                {/* Título */}
                <h3 style={Styles.getTitleStyle(isSelected)} title={name}>
                    {name}
                </h3>

                {/* Ver reporte */}
                <div style={Styles.getViewReportStyle(isSelected)} data-view-report="true">
                    <span>View Report</span>
                    <i className="pi pi-chevron-right" style={Styles.chevronStyle}></i>
                </div>

                {/* Elementos de animación */}
                <div style={Styles.animElement1Style}></div>
                <div style={Styles.animElement2Style}></div>
            </div>

            {/* Efecto de selección */}
            {isSelected && (
                <div style={Styles.selectionEffectStyle}></div>
            )}
        </Button>
    );
}

const Styles = {
    // Estilos para el contenedor de reportes
    reportContainer: {
        position: 'relative' as const,
        marginBottom: '3rem',
        textAlign: 'center' as const
    },
    reportTitle: {
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center'
    },
    reportTitleText: {
        fontSize: '1.875rem',
        fontWeight: 'bold',
        background: 'linear-gradient(to right, #4f46e5, #a855f7, #db2777)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text',
        color: 'transparent',
        letterSpacing: '-0.025em'
    },
    reportTitleLine1: {
        position: 'absolute' as const,
        left: '50%',
        bottom: '-1rem',
        transform: 'translateX(-50%)',
        width: '6rem',
        height: '0.25rem',
        background: 'linear-gradient(to right, #6366f1, #a855f7, #ec4899)',
        borderRadius: '9999px'
    },
    reportTitleLine2: {
        position: 'absolute' as const,
        left: '50%',
        bottom: '-1rem',
        transform: 'translateX(-50%)',
        width: '4rem',
        height: '0.25rem',
        background: 'linear-gradient(to right, #a5b4fc, #c4b5fd, #f9a8d4)',
        borderRadius: '9999px',
        filter: 'blur(4px)'
    },
    reportGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(204px, 1fr))',
        gap: '1rem',
        padding: '1.5rem',
        backgroundColor: '#f8fafc',
        borderRadius: '0.75rem',
        boxShadow: 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.05)'
    },

    // Estilos para el componente ReportItem
    getButtonStyle: (isSelected: boolean) => ({
        position: 'relative' as const,
        overflow: 'hidden',
        borderRadius: '0.75rem',
        transition: 'all 0.3s',
        minHeight: '150px',
        minWidth: '180px',
        width: '100%',
        padding: '1rem',
        boxShadow: isSelected ? '0 10px 15px -3px rgba(79, 70, 229, 0.1), 0 4px 6px -4px rgba(79, 70, 229, 0.1)' : '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
        transform: isSelected ? 'scale(1.05)' : 'scale(1)',
        zIndex: isSelected ? 10 : 'auto',
        border: isSelected ? '4px solid #a5b4fc' : '1px solid #e2e8f0',
        backgroundColor: '#ffffff'
    }),
    getGradientStyle: (gradientColors: { from: string, to: string }, isSelected: boolean) => ({
        position: 'absolute' as const,
        inset: '0',
        background: `linear-gradient(to bottom right, ${gradientColors.from}, ${gradientColors.to})`,
        opacity: isSelected ? 1 : 0,
        transition: 'opacity 0.3s'
    }),
    contentStyle: {
        position: 'relative' as const,
        padding: '1.5rem',
        height: '100%',
        display: 'flex',
        flexDirection: 'column' as const,
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center' as const
    },
    getIconContainerStyle: (isSelected: boolean) => ({
        width: '3.5rem',
        height: '3.5rem',
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: '1rem',
        transition: 'all 0.3s',
        backgroundColor: isSelected ? 'rgba(255, 255, 255, 0.2)' : 'rgba(255, 255, 255, 0.1)'
    }),
    getIconStyle: (isSelected: boolean) => ({
        fontSize: '1.25rem',
        color: isSelected ? '#ffffff' : '#4b5563'
    }),
    getTitleStyle: (isSelected: boolean) => ({
        fontWeight: 500,
        fontSize: '0.875rem',
        marginBottom: '0.75rem',
        transition: 'color 0.3s',
        color: isSelected ? '#ffffff' : '#1f2937',
        width: '100%',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        display: '-webkit-box',
        WebkitLineClamp: 2,
        WebkitBoxOrient: 'vertical' as const,
        maxHeight: '2.5rem'
    }),
    getViewReportStyle: (isSelected: boolean) => ({
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '0.75rem',
        fontWeight: 600,
        transition: 'color 0.3s',
        color: isSelected ? 'rgba(255, 255, 255, 0.8)' : '#6b7280',
        width: '100%',
        overflow: 'hidden',
        textOverflow: 'ellipsis'
    }),
    chevronStyle: {
        fontSize: '0.75rem',
        marginLeft: '0.25rem'
    },
    animElement1Style: {
        position: 'absolute' as const,
        right: 0,
        bottom: 0,
        width: '8rem',
        height: '8rem',
        background: 'linear-gradient(to top left, rgba(255, 255, 255, 0.1), transparent)',
        borderRadius: '50%',
        marginRight: '-4rem',
        marginBottom: '-4rem',
        transition: 'transform 0.5s'
    },
    animElement2Style: {
        position: 'absolute' as const,
        left: 0,
        top: 0,
        width: '6rem',
        height: '6rem',
        background: 'linear-gradient(to bottom right, rgba(255, 255, 255, 0.1), transparent)',
        borderRadius: '50%',
        marginLeft: '-3rem',
        marginTop: '-3rem',
        transition: 'transform 0.5s'
    },
    selectionEffectStyle: {
        position: 'absolute' as const,
        inset: '0',
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        animation: 'pulse 2s infinite'
    }
}



