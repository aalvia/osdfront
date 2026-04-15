import { EnvMode } from 'shared-types';
import { ApiBasePath, ApiIpDomain, ApiPort, ApiProtocol } from 'shared-types-product';

import { environmentDev, environmentLocal, environmentProd, environmentQa } from './';

const currentEnvironment: EnvMode = process.env.REACT_APP_ENVIRONMENT as EnvMode;

const getEnvironment = (key: string): string => {
    switch (currentEnvironment as any) {
        case EnvMode.DEV:
            return environmentDev[key] as any;
        case EnvMode.PROD:
            return environmentProd[key] as any;
        case EnvMode.TEST:
            return environmentQa[key] as any;
        case EnvMode.LOCAL:
            return environmentLocal[key] as any;
        default:
            return environmentDev[key] as any;
    }
};

const environment = {
    PROVIDER_API: {
        PROTOCOL: getEnvironment(ApiProtocol.PROVIDER_API_PROTOCOL),
        IP_DOMAIN: getEnvironment(ApiIpDomain.PROVIDER_API_IP_DOMAIN),
        PORT: getEnvironment(ApiPort.PROVIDER_API_PORT),
        BASE_PATH: getEnvironment(ApiBasePath.PROVIDER_API_BASE_PATH),
    },
};

export { environment };
