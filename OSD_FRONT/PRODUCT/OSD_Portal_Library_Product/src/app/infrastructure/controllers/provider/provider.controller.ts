import { mergeStaticControllers } from 'library-generic';
import { ProviderControllerInterface } from 'shared-types-product';

import { ProviderCompensationController } from './provider-compensation.controller';
import { ProviderContractController } from './provider-contract.controller';
import { ProviderCycleController } from './provider-cycle.controller';
import { ProviderManagementController } from './provider-management.controller';

export const ProviderController: ProviderControllerInterface = mergeStaticControllers(
    'ProviderController',
    ProviderCycleController,
    ProviderContractController,
    ProviderManagementController,
    ProviderCompensationController
);
