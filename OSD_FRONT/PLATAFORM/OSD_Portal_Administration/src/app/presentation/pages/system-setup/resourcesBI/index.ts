import { generateEmptyUuid } from 'services/uuid.helper'
export * from './resources-bi.enum'
import ResourcesBIStyles from './resourcesBI.module.scss'
export * from './resourcesBI.hook'
export * from './resourcesBI.page'
export { ResourcesBIStyles }

export * from './resources-bi.filter'
export * from './resources-bi.form'

export const EMPTY_RESOURCE_BI_UUID = generateEmptyUuid()