import {
    ProviderCompensationControllerInterface,
    ProviderCompensationInterface,
    ProviderContractControllerInterface,
    ProviderContractInterface,
    ProviderCycleControllerInterface,
    ProviderCycleInterface,
    ProviderManagementControllerInterface,
    ProviderManagementInterface,
} from './';

export interface ProviderControllerInterface
    extends
        ProviderCompensationControllerInterface,
        ProviderManagementControllerInterface,
        ProviderContractControllerInterface,
        ProviderCycleControllerInterface {}

export interface ProviderInterface
    extends
        ProviderCompensationInterface,
        ProviderManagementInterface,
        ProviderContractInterface,
        ProviderCycleInterface {}
