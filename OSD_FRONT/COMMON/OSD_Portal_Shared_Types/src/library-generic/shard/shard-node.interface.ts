import { GenericRequest, GenericResponse, ShardDatabaseData } from '..';

export interface ShardNodeControllerInterface {
    getAllShardNodes(data?: ShardNodeRequest): Promise<ShardNodeResponse>;
    insertShardNodes(data?: CreateUpdateShardNodeRequest): Promise<GenericResponse>;
}

export interface ShardNodeInterface {
    getAllShardNodes(data?: ShardNodeRequest, signal?: AbortSignal): Promise<ShardNodeResponse>;
    insertShardNodes(data?: CreateUpdateShardNodeRequest, signal?: AbortSignal): Promise<GenericResponse>;
}

export interface ShardNodeBase {
    idShardNode?: string;
}

export interface ShardNodeData extends ShardNodeBase {
    shardName?: string;
    idTopology?: string;
    topology?: string;
    environment?: string;
    tags?: string;
    databases?: ShardDatabaseData[];
}
export interface ShardNodeDetailData extends ShardNodeData {}
export interface ShardNodeResponse extends GenericResponse {
    data?: ShardNodeData[];
}
export interface ShardNodeRequest extends GenericRequest {
    idTopology?: string;
}
export interface CreateShardNodeRequest extends ShardNodeDetailData, ShardNodeBase {}
export interface UpdateShardNodeRequest extends CreateShardNodeRequest {}
export interface CreateUpdateShardNodeRequest extends UpdateShardNodeRequest {}
export interface DeleteShardNodeRequest extends ShardNodeBase {}
export interface ShardNodeDetailResponse extends GenericResponse {
    data?: ShardNodeDetailData;
}
export interface ShardNodeDetailRequest extends ShardNodeBase {}
