import {
    SecurityAlterDBControllerInterface,
    SecurityAlterDBInterface,
    SecurityAuthControllerInterface,
    SecurityAuthInterface,
    SecurityClientControllerInterface,
    SecurityClientInterface,
    SecurityDashboardControllerInterface,
    SecurityDashboardInterface,
    SecurityLocationControllerInterface,
    SecurityLocationInterface,
    SecurityModuleControllerInterface,
    SecurityModuleInterface,
    SecurityProfileControllerInterface,
    SecurityProfileInterface,
    SecurityReportControllerInterface,
    SecurityReportInterface,
    SecuritySettingControllerInterface,
    SecuritySettingInterface,
    SecurityUserControllerInterface,
    SecurityUserInterface,
    SecurityVersionControllerInterface,
    SecurityVersionInterface,
} from '.';

export interface SecurityControllerInterface
    extends
        SecurityAlterDBControllerInterface,
        SecurityAuthControllerInterface,
        SecurityClientControllerInterface,
        SecurityDashboardControllerInterface,
        SecurityLocationControllerInterface,
        SecurityModuleControllerInterface,
        SecurityProfileControllerInterface,
        SecurityReportControllerInterface,
        SecuritySettingControllerInterface,
        SecurityUserControllerInterface,
        SecurityVersionControllerInterface {}

export interface SecurityInterface
    extends
        SecurityAlterDBInterface,
        SecurityAuthInterface,
        SecurityClientInterface,
        SecurityDashboardInterface,
        SecurityLocationInterface,
        SecurityModuleInterface,
        SecurityProfileInterface,
        SecurityReportInterface,
        SecuritySettingInterface,
        SecurityUserInterface,
        SecurityVersionInterface {}
