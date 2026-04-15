import { ProgressSpinner } from 'primereact/progressspinner';
import React, { useMemo } from 'react';
import { LoadingMessageComponentProps, PaletteColors } from 'shared-types';
import { LoadingMessageStyles } from '.';
import { appImages, colors } from '../../../../../domain';
import { ButtonComponent } from '../../buttons';
import { ImageComponent } from '../../image';

export const useLoadingMessageHook = (props: LoadingMessageComponentProps) => {
    const {
        backgroundColor = `${colors.white}95`,
        container = {},
        loading,
        message,
        tint = PaletteColors.secondary,
    } = props;

    const renderLoading = useMemo(() => {
        if (loading?.disabled) return null;
        if (typeof loading?.display !== 'boolean') return null;
        if (!loading?.display) return null;

        const {
            title = 'Please wait...',
            description = `Processing your request. We're almost there!`,
            size = 50,
            onPressAction,
            cancelButtonText = 'Cancel Request',
        } = loading;

        return (
            <div
                className={`${LoadingMessageStyles.container} fadeIn`}
                style={{
                    backgroundColor,
                    ...container,
                }}
            >
                <ProgressSpinner
                    style={{ width: `${size}px`, height: `${size}px`, margin: '1rem' }}
                    strokeWidth="5"
                    animationDuration=".5s"
                    className="custom-progress-spinner"
                />
                <div className={LoadingMessageStyles.textContent}>
                    <span style={{ fontWeight: 'bold', fontSize: '1rem' }}>{title}</span>
                </div>
                <div className={LoadingMessageStyles.textContent}>
                    <span style={{ fontSize: '0.8rem' }}>{description}</span>
                </div>
                {onPressAction ? (
                    <ButtonComponent
                        onPressButton={onPressAction}
                        textButton={cancelButtonText}
                        outlined
                        className={`btn-${tint}-fill`}
                        container={{
                            margin: '0.5rem',
                            borderRadius: 5,
                        }}
                    />
                ) : null}
            </div>
        );
    }, [loading, backgroundColor, container]);

    const renderEmpty = useMemo(() => {
        if (message?.hideMessage) return null;
        if (loading?.display) return null;
        if (!message?.display) return null;

        const {
            title = 'Content Empty Because:',
            size = 125,
            onPressAction,
            onClearRequest,
            displayHeader = true,
            retryButtonText = 'Retry Request',
        } = message;

        const description =
            message?.description?.trim?.()?.length > 0
                ? message.description
                : "Your request either didn't finish or was stopped. Please try again.";

        return (
            <div
                className={`${LoadingMessageStyles.container} fadeIn`}
                style={{
                    backgroundColor,
                    ...container,
                }}
            >
                {displayHeader && (
                    <>
                        <ImageComponent
                            width={`${size}`}
                            height={`${size}`}
                            source={appImages.empty}
                            style={{
                                objectFit: 'contain',
                                padding: '1rem',
                            }}
                        />
                        <div className={LoadingMessageStyles.textContent}>
                            <span style={{ fontWeight: 'bold', fontSize: '1rem' }}>{title}</span>
                        </div>
                    </>
                )}
                <div className={LoadingMessageStyles.textContent}>
                    <span style={{ fontSize: '0.8rem' }}>{description}</span>
                </div>
                {onPressAction ? (
                    <ButtonComponent
                        onPressButton={onPressAction}
                        textButton={retryButtonText}
                        outlined
                        className={`btn-${tint}-fill`}
                        container={{
                            margin: '0.5rem',
                            borderRadius: 5,
                        }}
                    />
                ) : null}
                {onClearRequest && (
                    <ButtonComponent
                        onPressButton={onClearRequest}
                        textButton="Close"
                        outlined
                        isText={true}
                        container={{
                            margin: '0.5rem',
                            borderRadius: 5,
                        }}
                    />
                )}
            </div>
        );
    }, [message, backgroundColor, container]);

    return {
        backgroundColor,
        container,
        loading,
        renderLoading,
        renderEmpty,
    };
};
