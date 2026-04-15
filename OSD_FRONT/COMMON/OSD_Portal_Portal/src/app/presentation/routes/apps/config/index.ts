import { consoleLog } from 'library-generic';
import {
    AdminNamePage,
    AnalyticsNamePage,
    AuthNamePage,
    DashboardNamePage,
    JournalNamePage,
    remoteName,
    RemoteNamePage,
    ReportNamePage,
    ShardManagerNamePage,
} from 'shared-types';
import { ProviderNamePage } from 'shared-types-product';

const WEBPACK_CONFIG_PROTOCOL = process.env.REACT_APP_WEBPACK_CONFIG_PROTOCOL;
const BASE_REMOTE = '/remoteEntry.js';

const remoteUrls: Partial<Record<RemoteNamePage, string>> = {
    [remoteName.admin]: `${WEBPACK_CONFIG_PROTOCOL}://${process.env.REACT_APP_ADMINISTRATION}${BASE_REMOTE}`,
    [remoteName.analytics]: `${WEBPACK_CONFIG_PROTOCOL}://${process.env.REACT_APP_ANALYTICS}${BASE_REMOTE}`,
    [remoteName.auth]: `${WEBPACK_CONFIG_PROTOCOL}://${process.env.REACT_APP_AUTHENTICATION}${BASE_REMOTE}`,
    [remoteName.dashboard]: `${WEBPACK_CONFIG_PROTOCOL}://${process.env.REACT_APP_DASHBOARD}${BASE_REMOTE}`,
    [remoteName.journal]: `${WEBPACK_CONFIG_PROTOCOL}://${process.env.REACT_APP_JOURNAL}${BASE_REMOTE}`,
    [remoteName.providers]: `${WEBPACK_CONFIG_PROTOCOL}://${process.env.REACT_APP_PROVIDERS}${BASE_REMOTE}`,
    [remoteName.reports]: `${WEBPACK_CONFIG_PROTOCOL}://${process.env.REACT_APP_REPORTS}${BASE_REMOTE}`,
    [remoteName.shard]: `${WEBPACK_CONFIG_PROTOCOL}://${process.env.REACT_APP_SHARD}${BASE_REMOTE}`,
};

const enumToRemoteMap = [
    [AdminNamePage, remoteName.admin],
    [AnalyticsNamePage, remoteName.analytics],
    [AuthNamePage, remoteName.auth],
    [DashboardNamePage, remoteName.dashboard],
    [JournalNamePage, remoteName.journal],
    [ReportNamePage, remoteName.reports],
    [ProviderNamePage, remoteName.providers],
    [ShardManagerNamePage, remoteName.shard],
] as const;

const toKebabPageFormat = (input: string): string =>
    input
        .replace(/Page$/, '')
        .replace(/([a-z])([A-Z])/g, '$1-$2')
        .toLowerCase() + '.page';

const findRemoteName = (key: any): RemoteNamePage | null => {
    for (const [pages, remote] of enumToRemoteMap) {
        if (Object.values(pages).includes(key)) {
            return remote;
        }
    }
    return null;
};

export const getRemoteModule = (key: string) => {
    const exportName = key.split('_')[0];
    const module = toKebabPageFormat(exportName);
    consoleLog('getRemoteModule', module);
    const remote = findRemoteName(key);
    if (!remote) {
        throw new Error(`Internal app error -> getRemoteModule: unknown key "${key}"`);
    }
    const remoteUrl = remoteUrls[remote];
    if (!remoteUrl) {
        throw new Error(`Missing remote URL for remote "${remote}"`);
    }
    return {
        key,
        module,
        exportName,
        remoteName: remote,
        remoteUrl,
    };
};
