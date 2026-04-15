import { models, Report } from 'powerbi-client';
import { PowerBIEmbed } from 'powerbi-client-react';
import React from 'react';
import { LoadingMessageComponent } from 'ui_components/loading-message.component';
import { PowerBIStyles, usePowerBIHook } from '.';
import { ClientSelectorSection } from './client-selector-section';

export const PowerBIPage = () => {

    const {
        data,
        embedData,
        embedDataLoad,
        displayEmpty,
        setReport,
        onChangeLoaded,
        onCancelRequest,
        onRetryRequest
    } = usePowerBIHook()

    return (
        <div className='mainContainer pl-3 pr-3'>
            {
                embedData?.reportId ?
                    <PowerBIEmbed
                        key={embedData.reportId}
                        embedConfig={{
                            type: 'report',
                            id: embedData.reportId,
                            embedUrl: embedData.embedUrl,
                            accessToken: embedData.embedToken,
                            tokenType: models.TokenType.Embed,
                            settings: {
                                panes: {
                                    filters: {
                                        expanded: false,
                                        visible: false
                                    }
                                },
                                background: models.BackgroundType.Transparent,
                                navContentPaneEnabled: false
                            },
                            pageView: 'oneColumn'
                        }}
                        eventHandlers={
                            new Map([
                                ['loaded', () => onChangeLoaded()],
                                /** ['rendered', function (event) { console.log(event.detail); }],
                                ['error', function (event) { console.log(event.detail); }],
                                ['visualClicked', () => console.log('visual clicked')],
                                ['pageChanged', (event) => console.log(event)],
                                ['loaded', function () {console.log('Report loaded');}],
                                ['rendered', function () { console.log('Report rendered'); }],
                                ['error', function (event) {console.log(event.detail);}],
                                ['visualClicked', () => console.log('visual clicked')],
                                ['pageChanged', (event) => console.log(event)], */
                            ])
                        }
                        cssClassName={PowerBIStyles.container}
                        getEmbeddedComponent={(embeddedReport) => {
                            setReport(embeddedReport as Report);
                        }}
                    /> : <ClientSelectorSection />
            }
            <LoadingMessageComponent
                loading={{
                    display: data?.loadingsRef?.current?.find || embedDataLoad?.loadingsRef?.current?.find,
                    onPressAction: onCancelRequest
                }}
                message={{
                    display: displayEmpty,
                    description: data?.emptyMessage ?? embedDataLoad?.emptyMessage,
                    onPressAction: onRetryRequest
                }}
            />
        </div>
    );
}