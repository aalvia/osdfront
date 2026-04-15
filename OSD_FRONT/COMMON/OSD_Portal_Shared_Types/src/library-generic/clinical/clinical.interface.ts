import {
    ClinicalAttributesControllerInterface,
    ClinicalAttributesInterface,
    ClinicalInstrumentsControllerInterface,
    ClinicalInstrumentsInterface,
    ClinicalStockControllerInterface,
    ClinicalStockInterface,
    MedicalSupplierControllerInterface,
    MedicalSupplierInterface
} from ".";

export interface ClinicalControllerInterface extends
    ClinicalInstrumentsControllerInterface,
    MedicalSupplierControllerInterface,
    ClinicalStockControllerInterface,
    ClinicalAttributesControllerInterface { }

export interface ClinicalInterface extends
    ClinicalInstrumentsInterface,
    MedicalSupplierInterface,
    ClinicalStockInterface,
    ClinicalAttributesInterface { }



