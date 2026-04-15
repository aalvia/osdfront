const internalServerMessage = 'A connection problem has occurred with our services, please check your internet connection or try again later.'

export enum ResponseCodeStatus {
    created = 100,
    notCreated = 101,

    updated = 102,
    notUpdated = 103,

    found = 104,
    notFound = 105,
    
    deleted = 106,
    notDeleted = 107,

    failed = 108,
    notGenerated = 109,
    none = 110,
    processing = 111,

    success = 200,
    
    badRequest = 400,
    unAuthorized = 401,
    paymentRequired = 402,
    forbidden = 403,
    urlNotFound = 404,
    methodNotAllowed = 405,
    methodNotAcceptable = 406,
    proxyAuthRequired = 407,
    requestTimeout = 408,
    dataDuplicate = 409,
    dataNotValid = 422,
    blocked = 423,

    internalServerError = 500,
    notImplement = 501,
    badGateway = 502,
    serviceUnavailable = 503,
    gatewayTimeout = 504,
    httpVersionNotSupported = 505,
    variantAlsoNegotiates = 506,
    insufficientStorage = 507,
    loopDetected = 508,
    bandwidthExceeded = 509,
    notExtended = 510,
    networkAuthRequired = 511,

    errorNetwork = 999
}

export enum ResponseCodeStringStatus {
    created = 'created',
    notCreated = 'notCreated',

    updated = 'updated',
    notUpdated = 'notUpdated',

    found = 'found',
    notFound = 'notFound',
    
    deleted = 'deleted',
    notDeleted = 'notDeleted',

    failed = 'failed',
    notGenerated = 'notGenerated',
    none = 'none',
    processing = 'processing',

    success = 'success',

    badRequest = 'badRequest',
    unAuthorized = 'unAuthorized',
    paymentRequired = 'paymentRequired',
    forbidden = 'forbidden',
    urlNotFound = 'urlNotFound',
    methodNotAllowed = 'methodNotAllowed',
    methodNotAcceptable = 'methodNotAcceptable',
    proxyAuthRequired = 'proxyAuthRequired',
    requestTimeout = 'requestTimeout',

    internalServerError = 'internalServerError',
    notImplement = 'notImplement',
    badGateway = 'badGateway',
    serviceUnavailable = 'serviceUnavailable',
    gatewayTimeout = 'gatewayTimeout',
    httpVersionNotSupported = 'httpVersionNotSupported',
    variantAlsoNegotiates = 'variantAlsoNegotiates',
    insufficientStorage = 'insufficientStorage',
    loopDetected = 'loopDetected',
    bandwidthExceeded = 'bandwidthExceeded',
    notExtended = 'notExtended',
    networkAuthRequired = 'networkAuthRequired',

    errorNetwork = 'errorNetwork',
}

export const HTTP_REQUEST_ERROR = {
    100: 'Request created successfully!',
    101: 'Creation failed, please try again or later',

    102: 'Request updated successfully!',
    103: 'Update failed, please try again or later',

    104: 'Data found successfully!',
    105: 'No data found, please try again or later',
    
    106: 'Deletion successful!',
    107: 'Deletion not completed, please try again or later',

    108: internalServerMessage,
    109: internalServerMessage,
    110: internalServerMessage,
    111: internalServerMessage,

    200: 'Request completed successfully!',
    
    400: 'We are sorry that your request could not be interpreted due to an internal error, please contact those responsible.',
    401: 'Your authentication could not be validated to obtain the requested response, we recommend that you log in again.',
    402: '',
    403: 'The platform does not have the necessary permissions for the requested content, please contact those responsible.',
    404: 'The requested content could not be found, please contact those responsible.',
    405: 'The requested content could not be found due to the incorrect request type, please contact those responsible.',
    406: internalServerMessage,
    407: internalServerMessage,
    408: 'The response time to our services has exceeded, please try again or later',

    500: internalServerMessage,
    501: 'The service is not publicly available, please contact the administrators and try again later.',
    502: 'The service is not available at the moment, please try again later.',
    503: 'The service is not available at the moment, please contact the administrators and try again later.',
    504: 'The service response timeout has exceeded, please try again or later.',
    505: internalServerMessage,
    506: internalServerMessage,
    507: internalServerMessage,
    508: internalServerMessage,
    509: 'The allowed bandwidth has been exceeded, please check your internet connection and try again later.',
    510: internalServerMessage,
    511: 'You need to be authenticated to gain access to the network, please try again or later.',

    999: 'Your internet connection could not be checked, please check your internet connection and try again.',
}

export enum ResponseCodeDB {
    success = 'success',
    warning = 'warning',
    error = 'error'
}

export enum ProviderDBCode {
    existProviderManagementData = 'DB_WARNING_4005',
    existingDeductionsDetails = 'DB_WARNING_4014',
}

export enum ErrorDBCode {
    blockedAccount = 'DB_ERROR_0010'
}

export enum SecurityDBCode {
    blockedAccount = 'DB_ERROR_0010',
    maintenance = 'DB_WARNING_1059',
    unauthorized = 'DB_ERROR_0006'
}