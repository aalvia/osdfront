export enum PayrollType {
    Normal = 'NORMAL',
    TrueUp = 'TRUE-UP',
}

export enum CalculationType {
    DefaultRules = 'DEFAULT_RULES',
    UserRules = 'USER_DEFINED_RULES',
}

export enum RangeType {
    MonthlyFiscal = 'MONTH_FISCAL',
    MonthlyFree = 'MONTH_FREE',
    QuarterlyFiscal = 'QUARTER_FISCAL',
    QuarterlyFree = 'QUARTER_FREE',
}

export enum CompensationAction {
    Save = 'Save',
    Resubmit = 'Resubmit',
    Approve = 'Approve',
    Submit = 'Submit',
    Close = 'Close',
}
