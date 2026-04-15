import { IFormField } from './ui';

export interface GeneralFilter {
    [key: string]: IFormField[];
}

export interface GeneralFilterContextProps {
    generalFilters: GeneralFilter;
    changeGeneralFilter: (key: string, data: IFormField[]) => void;
}
