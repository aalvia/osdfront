import { applyMixins, consoleLog } from 'library-generic';
import {
    ProviderCompensationInterface,
    ProviderContractInterface,
    ProviderCycleInterface,
    ProviderInterface,
    ProviderManagementInterface,
} from 'shared-types-product';

import { ProviderCompensationRepository } from './provider-compensation.repository';
import { ProviderContractRepository } from './provider-contract.repository';
import { ProviderCycleRepository } from './provider-cycle.repository';
import { ProviderManagementRepository } from './provider-management.repository';

export class ProviderRepository implements ProviderInterface {
    constructor() {
        this.initProviderRepository();
    }

    initProviderRepository() {
        consoleLog('ProviderRepository', 'Init ProviderRepository');
    }
}

export interface ProviderRepository
    extends
        ProviderManagementInterface,
        ProviderContractInterface,
        ProviderCompensationInterface,
        ProviderCycleInterface {}

applyMixins(ProviderRepository, [
    ProviderManagementRepository,
    ProviderContractRepository,
    ProviderCompensationRepository,
    ProviderCycleRepository,
]);
