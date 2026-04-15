export enum InstrumentsFilter {
    search = 'search',
    client = 'client'
}

export enum ClinicalInstrumentField {
    code = 'code',
    name = 'name',
    description = 'description',
    type = 'type',
    category = 'category',
    options = 'options',
    supplier = 'supplier',
    image = 'image'
}

export enum MedicalSupplierField {
    sale = 'sale',
    trade = 'trade',
    phone = 'phone',
    email = 'email',
    address = 'address'
}

export enum StockField {
    acquisitionDate = 'acquisitionDate',
    createDate = 'createDate',
    expirationDate = 'expirationDate',
    quantity = 'quantity',
    unit = 'unit',
    unitPrice = 'unitPrice',
    salePrice = 'salePrice',
    lowStockAlert = 'lowStockAlert',
    minimumOrder = 'minimumOrder',
}