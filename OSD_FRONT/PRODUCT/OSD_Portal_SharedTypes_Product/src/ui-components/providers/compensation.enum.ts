export enum CycleStatus {
    Open = 1,
    Pending = 2,
    Closed = 3,
    Unknown = -1,
}

export enum CycleField {
    Id = 'idProviderCompensationCycle',
    Description = 'cycleDescription',
    Types = 'idsCycleTypes',
    ProviderGroups = 'idsProviderGroups',
    PayrollType = 'idPayrollType',
    CalculationType = 'payrollCalculationType',
    AlertMessage = 'alertMessage',
    PaidToDate = 'amountPaidToDate',
    RangeType = 'rangeType',
    Status = 'statusCycle',
    CreatedBy = 'createdBy',
    IdNotification = 'idNotification',
    Client = 'idExternalEnterprise',
    DeductionsFile = 'deductionsFile',
    DeductionsTable = 'deductionsTable',
}

export enum CompensationStatus {
    Open = 1,
    Submitted = 2,
    Approved = 3,
    Declined = 4,
    Closed = 5,
}

export enum CompensationField {
    Id = 'idProviderCompensationHeader',
    ProviderName = 'groupName',
    MeasureType = 'measureType',
    Amount = 'amount',
    Calculated = 'calculatedAmount',
    TrueUpAmount = 'trueUpAmount',
    PaidToDate = 'paidToDate',
    OwedAmount = 'amountOwed',
    TotalOwed = 'netOwed',
    Guarantee = 'guaranteeAmount',
    Deductions = 'deductionsAmount',
    Total = 'netAmount',
    Contract = 'contractPerc',
    PayrollRef = 'payrollReference',
    ProviderNotes = 'providersNotes',
    AdminNotes = 'adminNotes',
    Status = 'statusHeader',
    IsOverwritten = 'isOverwritten',
    IsResubmitted = 'isResubmitted',
    SubmittedBy = 'submittedBy',
    SubmittedAt = 'submittedAt',
    ApprovedBy = 'approvedBy',
    ApprovedAt = 'approvedAt',
    DeclinedBy = 'declinedBy',
    DeclinedAt = 'declinedAt',
    ClosedBy = 'closedBy',
    ClosedAt = 'closedAt',
    OverwrittenBy = 'overwrittenBy',
    OverwrittenAt = 'overwrittenAt',
    ResubmittedBy = 'resubmittedBy',
    ResubmittedAt = 'resubmittedAt',
    NeedAttention = 'needAttention',
    WorkedDays = 'workedDays',
    IsTrueDown = 'isTrueDown',
}

export enum CompensationDetailHeaderField {
    Id = 'idPracticeName',
    PracticeName = 'practiceName',
    Amount = 'amount',
    ruleAmount = 'ruleAmount',
    calculated = 'calculatedAmount',
    contract = 'contractPerc',
    guarantee = 'guaranteeAmount',
    deductions = 'deductionsAmount',
    workedDays = 'workedDays',
    totalOwed = 'totalOwed',
    paidToDate = 'paidToDate',
    trueUpAmount = 'trueUpAmount',
    owedAmount = 'owedAmount',
}

export enum CompensationDetailField {
    Id = 'idRow',
    Date = 'date',
    Amount = 'amount',
}

export enum CompensationsDownloadField {
    CompensationColumns = 'compensationColumns',
    DetailsColumns = 'detailsColumns',
    File = 'file',
}

export enum UserConfigType {
    CompensationsDownload = 'COMPENSATION_DOWNLOAD',
}

export enum UserConfigDetail {
    VisibleColumns = 'VISIBLE_COLUMNS',
}

export enum DeductionField {
    Id = 'idProviderCompensationDeduction',
    CalculationRuleType = 'calculationRuleType',
    OriginalRuleType = 'originalRuleType',
    OriginalName = 'originalName',
    Description = 'description',
    File = 'file',
    Amount = 'amount',
    RuleAmount = 'ruleAmount',
    RulePerc = 'rulePercentage',
    TotalAmount = 'deductionTotalAmount',
    OriginalLocation = 'originalLocation',
    IdLocation = 'idLocation',
    Vendor = 'vendor',
}

export enum CompensationAction {
    Recalculate = 'recalculate',
}
