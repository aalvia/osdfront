import { MutationContext } from 'shared-types-product';

import { generateGraphQLRequest } from '../../../application';

export const UPDATE_MANAGEMENT_MUTATION = generateGraphQLRequest(MutationContext.updateManagement, true);
export const CHANGE_STATUS_MANAGEMENT_MUTATION = generateGraphQLRequest(MutationContext.changeStatusManagement, true);
export const SAVE_MANAGEMENT_BY_GROUP_MUTATION = generateGraphQLRequest(MutationContext.saveManagementsByGroup, true);

export const CREATE_CONTRACT_MUTATION = generateGraphQLRequest(MutationContext.createContract, true);
export const UPDATE_CONTRACT_MUTATION = generateGraphQLRequest(MutationContext.updateContract, true);
export const DELETE_CONTRACT_MUTATION = generateGraphQLRequest(MutationContext.deleteContract, true);
export const UPDATE_CONTRACT_STATUS_MUTATION = generateGraphQLRequest(MutationContext.updateContractStatus, true);

export const CREATE_CYCLE_MUTATION = generateGraphQLRequest(MutationContext.createCycle, true);
export const DELETE_CYCLE_MUTATION = generateGraphQLRequest(MutationContext.deleteCycle, true);
export const RECALCULATE_CYCLE_MUTATION = generateGraphQLRequest(MutationContext.recalculateCycle, true);

export const UPLOAD_DEDUCTIONS_MUTATION = generateGraphQLRequest(MutationContext.uploadDeductions, true);
export const SAVE_DEDUCTIONS_MUTATION = generateGraphQLRequest(MutationContext.saveDeductions, true);

export const DOWNLOAD_COMPENSATIONS_MUTATION = generateGraphQLRequest(MutationContext.downloadCompensations, true);
export const SUBMIT_ALL_COMPENSATIONS_MUTATION = generateGraphQLRequest(MutationContext.submitAllCompensations, true);
export const OVERWRITE_ALL_COMPENSATIONS_MUTATION = generateGraphQLRequest(MutationContext.overwriteAllCompensations, true);
export const CLOSE_ALL_COMPENSATIONS_MUTATION = generateGraphQLRequest(MutationContext.closeAllCompensations, true);

export const UPDATE_COMPENSATION_MUTATION = generateGraphQLRequest(MutationContext.updateCompensation, true);
export const RESUBMIT_COMPENSATION_MUTATION = generateGraphQLRequest(MutationContext.resubmitCompensation, true);
export const OVERWRITE_COMPENSATION_MUTATION = generateGraphQLRequest(MutationContext.overwriteCompensation, true);
export const DELETE_COMPENSATION_MUTATION = generateGraphQLRequest(MutationContext.deleteCompensation, true);
export const RECALCULATE_COMPENSATION_MUTATION = generateGraphQLRequest(MutationContext.recalculateCompensation, true);

export const CREATE_UPDATE_USER_CONFIG_MUTATION = generateGraphQLRequest(MutationContext.createUpdateUserConfig, true);
