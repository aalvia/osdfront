import { ElementIteration, GenericResponse } from '..';

export interface ShardSettingControllerInterface {
    getShardSettings(): Promise<ShardSettingResponse>;
    generateRandomAesKey(): Promise<GenerateAesKeyResponse>;
    setShardSettings(data: CreateUpdateShardSettingRequest): Promise<GenericResponse>;
}

export interface ShardSettingInterface {
    getShardSettings(signal?: AbortSignal): Promise<ShardSettingResponse>;
    generateRandomAesKey(signal?: AbortSignal): Promise<GenerateAesKeyResponse>;
    setShardSettings(data: CreateUpdateShardSettingRequest, signal?: AbortSignal): Promise<GenericResponse>;
}

export interface ShardSettingBase {}

export interface ShardPolicies {
    autoScaling?: boolean;
    autoFailover?: boolean;
    readReplicas?: boolean;
    maxConnectionsPerShard?: number;
    defaultStorageGb?: number;
}

export interface ShardNotifications {
    alertNotification?: boolean;
    alertEmail?: string;
    webhookUrl?: string;
    cpuThreshold?: number;
    replicaLag?: number;
}

export interface ShardSecurity {
    apikey?: string;
    allowIpRanges?: string;
    enforceTls?: boolean;
    auditLogging?: boolean;
}

export interface ShardRegion extends ElementIteration {}

export interface ShardSettingData extends ShardSettingBase {
    shardPolicies?: ShardPolicies;
    shardNotifications?: ShardNotifications;
    shardSecurity?: ShardSecurity;
    shardRegions?: ShardRegion[];
}
export interface ShardSettingResponse extends GenericResponse {
    data?: ShardSettingData;
}
export interface CreateShardSettingRequest extends ShardSettingData, ShardSettingBase {}
export interface UpdateShardSettingRequest extends CreateShardSettingRequest {}
export interface CreateUpdateShardSettingRequest extends UpdateShardSettingRequest {}

export interface GenerateAesKeyResponse extends GenericResponse {
    data: string;
}
