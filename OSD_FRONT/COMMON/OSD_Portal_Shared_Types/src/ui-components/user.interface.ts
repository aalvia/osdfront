import { LoadingDataActions } from '.';
import { UserData } from '../library-generic';

export interface UserContextProps {
    authToken: LoadingDataActions<string, any, Record<string, any>>;
    userData: UserData;
    userManager: any;
    setUserManager: React.Dispatch<any>;
    onCloseSession: () => Promise<void>;
}
