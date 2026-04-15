import React, { useContext, useMemo } from 'react';
import { SidebarHeaderComponentProps } from 'shared-types';
import { SidebarHeaderStyles } from '.';
import { appImages } from '../../../../../domain';
import { DictionaryContext, UserContext } from '../../../../providers';
import { ImageComponent } from '../../image';

const clientsLogoSidebar = process.env.REACT_APP_CLIENTS_LOGO_SIDEBAR
    ? process.env.REACT_APP_CLIENTS_LOGO_SIDEBAR.split(',')
    : [];

export const useSidebarHeaderHook = (props: SidebarHeaderComponentProps) => {
    const { collapse, breaking, onPressCollapse } = { ...props };

    const { getLabelLanguage } = useContext(DictionaryContext);

    const { descriptionLogo } = getLabelLanguage('uiComponents.authCard');

    const { userData } = useContext(UserContext);

    const onPress = () => {
        onPressCollapse?.(!collapse);
    };

    const isLargeClientName: boolean = userData?.userInfo?.EnterpriseName?.length > 14;

    const showClientLogoInSidebar: boolean = clientsLogoSidebar.includes(userData?.userInfo?.idExternalEnterprise);

    const renderIcon = useMemo(() => {
        const size = {
            height: 40,
            width: 45,
        };

        if (showClientLogoInSidebar && isLargeClientName && !collapse) {
            size.height = 80;
            size.width = 70;
        }

        return (
            <div
                className={`${SidebarHeaderStyles.content} ${showClientLogoInSidebar && isLargeClientName ? 'justify-content-center' : ''}`}
            >
                {showClientLogoInSidebar ? (
                    <>
                        <div className={`${SidebarHeaderStyles.iconContainer} name`}>
                            <ImageComponent
                                width={`${size.width}`}
                                height={`${size.height}`}
                                source={userData?.userInfo?.logo?.url}
                                style={{
                                    objectFit: 'contain',
                                    objectPosition: 'left center',
                                }}
                                container={{
                                    height: size.height,
                                    width: size.width,
                                    marginRight: 5,
                                }}
                            />
                        </div>
                        {collapse || isLargeClientName ? null : (
                            <div className={`${SidebarHeaderStyles.txtContainer} fadeIn`}>
                                <p className={`${SidebarHeaderStyles.title}`}>{userData?.userInfo?.EnterpriseName}</p>
                            </div>
                        )}
                    </>
                ) : (
                    <>
                        <div className={SidebarHeaderStyles.iconContainer}>
                            <img src={appImages.icon} alt="OSDental Logo" width="25" />
                        </div>
                        {collapse ? null : (
                            <div className={`${SidebarHeaderStyles.txtContainer} fadeIn`}>
                                <p className={`${SidebarHeaderStyles.title}`}>OSDental</p>
                                <p className={`${SidebarHeaderStyles.description}`}>{descriptionLogo}</p>
                            </div>
                        )}
                    </>
                )}
            </div>
        );
    }, [collapse]);

    return {
        breaking,
        collapse,
        onPress,
        renderIcon,
    };
};
