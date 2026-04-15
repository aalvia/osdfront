import { CatalogSecurityModuleControllerInterface } from "./catalog-security-module.interface";
import { CatalogSecurityReportControllerInterface } from "./catalog-security-report.interface";

export interface CatalogSecurityControllerInterface extends
    CatalogSecurityModuleControllerInterface,
    CatalogSecurityReportControllerInterface { }