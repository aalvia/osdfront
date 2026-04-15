export const validateRange = (min: number, max: number, required = false): Record<string, any> => {
    const values = {
        min: {
            hint: '',
            valid: false,
            required
        },
        max: {
            hint: '',
            valid: false,
            required
        }
    };

    if (max > 0) values.min.required = typeof min === 'number';

    if (min >= 0) values.max.required = typeof max === 'number';

    if (min > max) {
        values.min.hint = 'others.invalidRanges.min';
        values.min.valid = false;
        values.max.valid = false;
        values.max.hint = 'others.invalidRanges.max';
    } else {
        values.min.hint = '';
        values.max.hint = '';
        values.min.valid = true;
        values.max.valid = true;
    }
    return values;
};
