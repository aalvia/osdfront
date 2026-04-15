import { ElementIteration } from 'shared-types';

const officeLocationItems: ElementIteration[] = [
    { code: '0-5', name: '0-5' },
    { code: '6-10', name: '6-10' },
    { code: '11-20', name: '11-20' },
    { code: '20+', name: '20+' }
]

const getItemCatalogByCode = (catalog: ElementIteration[], code?: string, key?: string) => {
    let item: ElementIteration = null
    if (catalog?.length > 0) {
        if (key?.trim?.()?.length > 0) {
            item = catalog.find(c => c?.[key] === code)
        } else {
            item = catalog.find(c => c?.code === code)
        }
    }
    return item?.code ? {...item} : null
}

export {
    officeLocationItems,
    getItemCatalogByCode
}