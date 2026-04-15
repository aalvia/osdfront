import {
    ShardDatabaseControllerInterface,
    ShardDatabaseInterface,
    ShardNodeControllerInterface,
    ShardNodeInterface,
    ShardSettingControllerInterface,
    ShardSettingInterface,
} from '.';

export interface ShardControllerInterface
    extends ShardDatabaseControllerInterface, ShardNodeControllerInterface, ShardSettingControllerInterface {}

export interface ShardInterface extends ShardDatabaseInterface, ShardNodeInterface, ShardSettingInterface {}
