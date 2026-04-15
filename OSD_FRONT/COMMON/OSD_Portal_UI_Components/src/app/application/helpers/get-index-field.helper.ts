import { IFormField } from 'shared-types';

export function getIndexField(fields: IFormField[], field: string): number | null;
export function getIndexField(fields: IFormField[], field: string[]): number[] | null;
export function getIndexField(fields: IFormField[], field: string | string[]): number | number[] | null {
    if (!fields || fields.length === 0) return null;
    if (Array.isArray(field)) {
        const indices = field.map((fld) => fields.findIndex((f) => f.field === fld)).filter((index) => index !== -1);
        return indices.length > 0 ? indices : null;
    }
    const index = fields.findIndex((f) => f.field === field);
    return typeof index === 'number' && index !== -1 ? index : null;
}

export const getFieldValue = (fields: IFormField[], field: string): any => {
    const index = getIndexField(fields, field);
    if (index === null) return null;
    return fields[index]?.value;
};
