import { GenericResponse } from '..';

export interface JournalSettingControllerInterface {
    getJournalSetting(data: JournalSettingRequest): Promise<JournalSettingDetailResponse>;
    createJournalSetting(data: CreateUpdateJournalSettingRequest): Promise<GenericResponse>;
    updateJournalSetting(data: CreateUpdateJournalSettingRequest): Promise<GenericResponse>;
}

export interface JournalSettingInterface {
    getJournalSetting(data: JournalSettingRequest, signal?: AbortSignal): Promise<JournalSettingDetailResponse>;
    createJournalSetting(data: CreateUpdateJournalSettingRequest, signal?: AbortSignal): Promise<GenericResponse>;
    updateJournalSetting(data: CreateUpdateJournalSettingRequest, signal?: AbortSignal): Promise<GenericResponse>;
}

export interface JournalSettingBase {
    idJournalSetting?: string;
    idExternalEnterprise?: string;
}

export interface JournalSettingData extends JournalSettingBase {
    closeDate?: string;
}

export interface JournalSettingDetailData extends JournalSettingData { }

export interface JournalSettingResponse extends GenericResponse {
    data?: JournalSettingData[];
}

export interface JournalSettingRequest extends JournalSettingBase { }

export interface CreateJournalSettingRequest extends JournalSettingDetailData, JournalSettingBase { }

export interface UpdateJournalSettingRequest extends CreateJournalSettingRequest { }

export interface CreateUpdateJournalSettingRequest extends UpdateJournalSettingRequest { }

export interface DeleteJournalSettingRequest extends JournalSettingBase { }

export interface JournalSettingDetailResponse extends GenericResponse {
    data?: JournalSettingDetailData;
}

export interface JournalSettingDetailRequest extends JournalSettingRequest { }
