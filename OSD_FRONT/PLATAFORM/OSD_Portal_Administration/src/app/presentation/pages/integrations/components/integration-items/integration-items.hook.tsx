import { IconField } from "primereact/iconfield";
import { InputIcon } from "primereact/inputicon";
import { InputText } from "primereact/inputtext";
import React, { useMemo, useState } from "react";
import { useNavigation } from "services/navigation.helper";
import {
    IconFamily,
    NavigationPage,
    ProviderItemData
} from "shared-types";
import { useAlertConfirmHook } from "ui_components/alert-confirm.hook";
import { ButtonComponent } from "ui_components/button.component";
import { CardComponent } from "ui_components/card.component";
import { IconComponent } from "ui_components/icon.component";
import { ImageComponent } from "ui_components/image.component";
import { StatusComponent } from "ui_components/status.component";
import { IntegrationItemsStyles } from ".";

interface IntegrationItemsProps {
    items: ProviderItemData[]
}

export const useIntegrationItemsHook = ({ items }: IntegrationItemsProps) => {

    const [search, setSearch] = useState('');
    const [integrations, setIntegrations] = useState(items || []);

    const renderItems = useMemo(() => {
        if (integrations.length === 0) {
            return (
                <div className="col-12 h-full flex justify-content-center">
                    <p>No available data</p>
                </div>
            );
        }
        return integrations.map(element => {
            return (
                <div className="col-12 xl:col-4" key={element.idProvider}>
                    <IntegrationItemComponent integration={element} />
                </div>
            )
        })
    }, [integrations]);

    const handleChangeSearch = (e) => {
        const { value } = e.target;
        const newItems = items.filter(item => item.name?.toLowerCase().includes(value?.toLowerCase()));
        setSearch(value);
        setIntegrations(newItems);
    }

    const renderFilter = useMemo(() => {
        return (
            <IconField iconPosition="left">
                <InputIcon className="pi pi-search"> </InputIcon>
                <InputText placeholder="Find an app" onChange={handleChangeSearch} value={search} />
            </IconField>
        );
    }, [search]);

    return {
        renderItems,
        renderFilter
    }
}

interface IntegrationItemProps {
    integration: ProviderItemData
}

const IntegrationItemComponent = ({ integration }: IntegrationItemProps) => {
    const {
        navigateTo,
    } = useNavigation()
    const alert = useAlertConfirmHook({});

    const onClick = () => {
        navigateTo(
            NavigationPage.adminIntegrationConnection,
            {
                state: {
                    integration,
                    embedded: integration?.embedded
                }
            }
        )
    }

    return (
        <CardComponent className={`h-full ${IntegrationItemsStyles.card_container}`} container={{ borderRadius: 5 }} >
            <div className="h-full grid m-0 flex-column justify-content-between">
                <div className="card_header">
                    <div className="col-12 flex flex-wrap justify-content-between">
                        <ImageComponent
                                width='50'
                                height='50'
                                source={integration?.image?.url}
                                style={{
                                    objectFit: 'contain'
                                }}
                                container={{ display: "flex" }}
                            />
                        {
                            integration?.url &&
                            <div className="flex">
                                <a className={`${IntegrationItemsStyles.integration_link} flex align-items-center`} href={integration.url} target="_blank">
                                    {integration.urlDomain}
                                    <i className="pi pi-external-link ml-2"></i>
                                </a>
                            </div>
                        }
                    </div>
                    <div className="col-12">
                        <div className="flex flex-column">
                            <span className="font-bold">{integration.name}</span>
                            <span>{integration.nameTypeConnection}</span>
                        </div>
                        <p>{integration.description}</p>
                    </div>  
                </div>
                <div className="col-12 flex justify-content-end">
                    <StatusComponent value={integration.status} className={IntegrationItemsStyles.status_container} />
                    <ButtonComponent
                        rounded={false}
                        onPressButton={onClick}
                        className='btn-white btn-icon ml-2 p-0 flex justify-content-end min-w-min'
                        container={{
                            borderRadius: 5
                        }} >
                        <IconComponent family={IconFamily.ion5} name="IoSettingsOutline" />
                    </ButtonComponent>
                </div>
            </div>
            {alert.renderAlert}
        </CardComponent>
    );
}