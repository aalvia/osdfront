import { consoleLog, onCancelToken, readSessionStorage, SecurityController, writeSessionStorage } from "library-generic";
import React, { useCallback, useContext, useEffect } from "react";
import { AdvertisementResponse, ImageType, QueryContext, ResponseCodeDB, SessionStorageKey } from "shared-types";
import { useAlertConfirmHook } from "../../hooks";
import { UserContext } from "../../providers";
import { ImageComponent } from "../ui";

export const useAdvertisementHook = () => {
    const alert = useAlertConfirmHook({});
    const { userData } = useContext(UserContext)

    useEffect(() => {
        return () => {
            onCancelToken(QueryContext.getCurrentAdvertising)
        }
    }, [])

    useEffect(() => {
        if (userData && readSessionStorage(SessionStorageKey.advertisementShowed) !== 'S') {
            onGetAdvertisement();
        }
    }, [userData]);

    const onGetAdvertisement = async () => {
        const result = await SecurityController.getCurrentAdvertising();
        consoleLog('onGetAdvertisement', result);
        const success = result?.status === ResponseCodeDB.success;
        if (success) {
            alert.onChangeDisplay(true, {
                message: renderAdvertisement(result),
                extraData: {
                    colorClassName: 'warning',
                    classname: '',
                    enableClose: true,
                    enableCancel: false,
                    enableConfirm: false
                },
                containerStyles: {
                    padding: 0
                }
            });
            writeSessionStorage(SessionStorageKey.advertisementShowed, 'S');
        }
    }

    const renderAdvertisement = useCallback((data: AdvertisementResponse) => {
        return (
            <ImageComponent
                source={`${data.data.image}`}
                alt="Advertisement"
                style={{ objectFit: "contain", height: "100%", display: 'block' }}
                container={{ height: "100%", display: 'flex' }}
                type={ImageType.preview}
            />
        );
    }, []);

    return {
        alert
    }
}