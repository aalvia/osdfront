import { EnterPrisePoliciesData, ValidatePasswordResult } from 'shared-types';

export const validatePassword = (value: string, validations: EnterPrisePoliciesData[] = []) => {
    
    const result: ValidatePasswordResult = {
        valid: validations && validations.length > 0,
        missingValidations: [],
    };

    for (const validation of validations) {
        const regex = new RegExp(validation.regex);
        if (!regex.test(value)) {
            result.valid = false;
            result.missingValidations.push(validation.label);
        }
    }
    return result;
}
