export interface DictionaryContextProps {
    getLabelLanguage: (keyPath: string) => any
}

export enum Languages {
    en = 'en',
    es = 'es',
    fr = 'fr'
}