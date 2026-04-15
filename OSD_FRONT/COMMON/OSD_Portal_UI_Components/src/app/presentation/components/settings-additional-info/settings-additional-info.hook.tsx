import { consoleLog } from "library-generic";
import { IconField } from "primereact/iconfield";
import { InputIcon } from "primereact/inputicon";
import { InputText } from 'primereact/inputtext';
import React, { useContext, useMemo } from "react";
import { ResponseCodeDB, ToastActionId, ToastPosition, UserProfileType } from "shared-types";
import { useActivePermission } from "../../hooks";
import { ClientContext, ToastContext, UserContext } from "../../providers";
import { ImageComponent } from "../ui";
import { LabelComponent } from "../ui/label";

const toastId = ToastActionId.settings

export const useSettingsAdditionalInfoHook = () => {
    const {
        userData
    } = useContext(UserContext)

    const {
        selectedClient
    } = useContext(ClientContext)

    const {
        hasPermissionProfile
    } = useActivePermission()

    const {
        showToast
    } = useContext(ToastContext)

    const handleCopy = (text: string) => {
        navigator.clipboard.writeText(text)
            .then(() => {
                showToast({
                    id: toastId,
                    title: '',
                    subtitle: 'Copied to Clipboard.',
                    resultCode: ResponseCodeDB.success
                },
                    {
                        position: ToastPosition.bottomRight
                    }
                )
            })
            .catch(err => {
                consoleLog('Copy Error', err)
                showToast({
                    id: toastId,
                    title: '',
                    subtitle: 'Error to Copy to Clipboard.',
                    resultCode: ResponseCodeDB.error
                },
                    {
                        position: ToastPosition.bottomRight
                    }
                )
            });
    }

    const renderPersonalInfo = useMemo(() => {

        return (
            <div className="grid" style={{ margin: "0 -25px" }}>
                <div className="col-12 sm:col-8 md:col-8 flex flex-wrap">
                    <div className="col-12 md:col-6">
                        <LabelComponent label="Name" />
                        <InputText type="text" value={userData?.userInfo?.firstName} disabled />
                    </div>
                    <div className="col-12 md:col-6">
                        <LabelComponent label="Last Name" />
                        <InputText type="text" value={userData?.userInfo?.lastName} disabled />
                    </div>
                    <div className="col-12 md:col-6">
                        <LabelComponent label="Email" />
                        <IconField iconPosition="right">
                            <InputIcon className="pi pi-copy cursor-pointer" onClick={() => handleCopy(userData?.userInfo?.userName)}> </InputIcon>
                            <InputText type="text" value={userData?.userInfo?.userName} disabled />
                        </IconField>
                    </div>
                    <div className="col-12 md:col-6">
                        <LabelComponent label="Phone" />
                        <InputText type="text" value={userData?.userInfo?.phoneUser} disabled />
                    </div>
                </div>
                <div className="col-12 sm:col-4 md:col-4 flex align-items-center">
                    <ImageComponent
                        width='64'
                        height='64'
                        source={`${userData?.userInfo?.avatar?.url}`}
                        style={{
                            objectFit: 'contain',
                            borderRadius: "50%"
                        }}
                        container={{ width: "100%", display: "flex", justifyContent: "center" }}
                    />
                </div>
            </div>
        );
    }, [userData]);

    const renderCompanyInfo = useMemo(() => {
        const isMarketing = (hasPermissionProfile(UserProfileType.OSDMK) && selectedClient)
        const idExternalEnterprise = isMarketing ? selectedClient?.code : userData?.userInfo?.idExternalEnterprise
        const email = isMarketing ? selectedClient?.extraData?.email : userData?.userInfo?.email

        return (
            <div className="grid" style={{ margin: "0 -25px" }}>
                <div className="col-12 sm:col-8 md:col-8 flex flex-wrap">
                    <div className="col-12">
                        <LabelComponent label="Company Name" />
                        <InputText type="text" value={isMarketing ? selectedClient?.name : userData?.userInfo?.EnterpriseName} disabled />
                    </div>
                    <div className="col-12 md:col-6">
                        <LabelComponent label="Company ID" />
                        <IconField iconPosition="right">
                            <InputIcon className="pi pi-copy cursor-pointer" onClick={() => handleCopy(idExternalEnterprise)}> </InputIcon>
                            <InputText type="text" value={idExternalEnterprise} disabled />
                        </IconField>
                    </div>
                    <div className="col-12 md:col-6">
                        <LabelComponent label="EIN" />
                        <InputText type="text" value={isMarketing ? selectedClient?.extraData?.idTax : userData?.userInfo?.idTax} disabled />
                    </div>
                    <div className="col-12 md:col-6">
                        <LabelComponent label="Email" />
                        <IconField iconPosition="right">
                            <InputIcon className="pi pi-copy cursor-pointer" onClick={() => handleCopy(email)}> </InputIcon>
                            <InputText type="text" value={email} disabled />
                        </IconField>
                    </div>
                    <div className="col-12 md:col-6">
                        <LabelComponent label="Phone" />
                        <InputText type="text" value={isMarketing ? selectedClient?.extraData?.phone : userData?.userInfo?.EnterprisePhone} disabled />
                    </div>
                </div>
                <div className="col-12 sm:col-4 md:col-4 flex align-items-center">
                    <ImageComponent
                        width='64'
                        height='64'
                        source={`${isMarketing ? selectedClient?.extraData?.logo : userData?.userInfo?.logo?.url}`}
                        style={{
                            objectFit: 'contain',
                            borderRadius: "50%"
                        }}
                        container={{ width: "100%", display: "flex", justifyContent: "center" }}
                    />
                </div>
            </div>
        );
    }, [
        userData,
        selectedClient
    ]);

    return {
        renderPersonalInfo,
        renderCompanyInfo
    }
}