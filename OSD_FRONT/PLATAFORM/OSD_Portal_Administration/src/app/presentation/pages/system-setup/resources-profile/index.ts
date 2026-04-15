import { generateEmptyUuid } from 'services/uuid.helper'
import ResourcesProfileStyles from './resources-profile.module.scss'
export * from './resources-profile.hook'
export * from './resources-profile.page'
export { ResourcesProfileStyles }

export * from './resources-profile.enum'
export * from './resources-profile.filter'
export * from './resources-profile.form'

export const EMPTY_RESOURCE_PROFILE_UUID = generateEmptyUuid()
