import { QueryContext } from 'shared-types-product';

import { generateGraphQLRequest } from '../../../application';

export const GET_ALL_MANAGEMENTS_QUERY = generateGraphQLRequest(QueryContext.getAllManagements, true);
export const GET_MANAGEMENT_BY_ID_QUERY = generateGraphQLRequest(QueryContext.getManagementById, true);
export const GET_TYPES_FOR_CLIENT_QUERY = generateGraphQLRequest(QueryContext.getTypesForClient, true);
export const GET_GROUPS_BY_CLIENT_QUERY = generateGraphQLRequest(QueryContext.getGroupsByClient, true);
export const GET_USERS_BY_GROUP_QUERY = generateGraphQLRequest(QueryContext.getUsersByGroup, true);

export const GET_ALL_CONTRACTS_QUERY = generateGraphQLRequest(QueryContext.getAllContracts, true);
export const GET_CONTRACT_BY_ID_QUERY = generateGraphQLRequest(QueryContext.getContractById, true);

export const GET_ALL_CYCLES_QUERY = generateGraphQLRequest(QueryContext.getAllCycles, true);
export const GET_CYCLE_BY_ID_QUERY = generateGraphQLRequest(QueryContext.getCycleById, true);
export const GET_GROUP_TYPE_CYCLE_QUERY = generateGraphQLRequest(QueryContext.getGroupTypeCycle);
export const GET_PROVIDER_GROUPS_FOR_CYCLE_CREATION_QUERY = generateGraphQLRequest(QueryContext.getProviderGroupsForCycleCreation, true);

export const GET_ALL_COMPENSATIONS_QUERY = generateGraphQLRequest(QueryContext.getAllCompensations, true);
export const GET_COMPENSATION_BY_ID_QUERY = generateGraphQLRequest(QueryContext.getCompensationById, true);
export const GET_COMPENSATION_DETAILS_HEADERS_QUERY = generateGraphQLRequest(QueryContext.getCompensationDetailsHeaders, true);
export const GET_COMPENSATION_DETAILS_QUERY = generateGraphQLRequest(QueryContext.getCompensationDetails, true);
export const GET_ALL_DEDUCTIONS_QUERY = generateGraphQLRequest(QueryContext.getAllDeductions, true);
export const GET_LOCATIONS_BY_CLIENT_QUERY = generateGraphQLRequest(QueryContext.getAllLocationsByClient, true);
export const GET_ESTIMATED_DEDUCTION_TOTAL_QUERY = generateGraphQLRequest(QueryContext.getEstimatedDeductionDetails, true);
export const GET_USER_CONFIG_BY_TYPE_QUERY = generateGraphQLRequest(QueryContext.getUserConfigByType, true);
