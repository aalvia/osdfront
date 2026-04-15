import {
    ConnectionEndpointControllerInterface,
    ConnectionEndpointInterface,
    ConnectionLocationControllerInterface,
    ConnectionLocationInterface,
    ConnectionProviderControllerInterface,
    ConnectionProviderInterface,
    ConnectionServerEndpointControllerInterface,
    ConnectionServerEndpointInterface
} from '.';

export interface ConnectionControllerInterface extends
    ConnectionEndpointControllerInterface,
    ConnectionLocationControllerInterface,
    ConnectionProviderControllerInterface,
    ConnectionServerEndpointControllerInterface { }

export interface ConnectionInterface extends
    ConnectionEndpointInterface,
    ConnectionLocationInterface,
    ConnectionProviderInterface,
    ConnectionServerEndpointInterface { }