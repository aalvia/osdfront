import { GenericRequest, GenericResponse } from '..';

export interface ShardDatabaseControllerInterface {
    getAllDatabases(data?: ShardDatabaseRequest): Promise<ShardDatabaseResponse>;
    getDatabaseById(data?: ShardDatabaseDetailRequest): Promise<ShardDatabaseDetailResponse>;
    insertDatabase(data?: CreateUpdateShardDatabaseRequest): Promise<GenericResponse>;
    updateDatabase(data?: CreateUpdateShardDatabaseRequest): Promise<GenericResponse>;
    deleteDatabaseById(data?: DeleteShardDatabaseRequest): Promise<GenericResponse>;

    getListDatabases(): Promise<ShardDatabaseListResponse>;
}

export interface ShardDatabaseInterface {
    getAllDatabases(data?: ShardDatabaseRequest, signal?: AbortSignal): Promise<ShardDatabaseResponse>;
    getDatabaseById(data?: ShardDatabaseDetailRequest, signal?: AbortSignal): Promise<ShardDatabaseDetailResponse>;
    insertDatabase(data?: CreateUpdateShardDatabaseRequest, signal?: AbortSignal): Promise<GenericResponse>;
    updateDatabase(data?: CreateUpdateShardDatabaseRequest, signal?: AbortSignal): Promise<GenericResponse>;
    deleteDatabaseById(data?: DeleteShardDatabaseRequest, signal?: AbortSignal): Promise<GenericResponse>;

    getListDatabases(signal?: AbortSignal): Promise<ShardDatabaseListResponse>;
}

export interface ShardDatabaseBase {
    idDatabase?: string;
}

export interface ShardDatabaseListData extends ShardDatabaseBase {
    databaseName?: string;
    region?: string;
    engine?: string;
    tier?: string;
    size?: string;
    backup?: string;
}

export interface ShardDatabaseData extends ShardDatabaseListData {
    idRegion?: string;
    idEngine?: string;
    tags?: string;
    estimatedCost?: number;
    initialStorageGB?: number;
    maxStorageGB?: number;
    idTier?: string;
    idBackup?: string;
    replication?: boolean;
    encryptionAtRest?: boolean;
    encryptionInTransit?: boolean;
    autoScale?: boolean;
    storageAccount?: string;
    container?: string;
    scriptPath?: string;
    status?: string;
    idTopology?: string;
}
export interface ShardDatabaseDetailData extends ShardDatabaseData {}
export interface ShardDatabaseResponse extends GenericResponse {
    data?: ShardDatabaseData[];
}
export interface ShardDatabaseListResponse extends GenericResponse {
    data?: ShardDatabaseListData[];
}
export interface ShardDatabaseRequest extends GenericRequest {
    idType?: string;
}
export interface CreateShardDatabaseRequest extends ShardDatabaseDetailData, ShardDatabaseBase {}
export interface UpdateShardDatabaseRequest extends CreateShardDatabaseRequest {}
export interface CreateUpdateShardDatabaseRequest extends UpdateShardDatabaseRequest {}
export interface DeleteShardDatabaseRequest extends ShardDatabaseBase {}
export interface ShardDatabaseDetailResponse extends GenericResponse {
    data?: ShardDatabaseDetailData;
}
export interface ShardDatabaseDetailRequest extends ShardDatabaseBase {}
