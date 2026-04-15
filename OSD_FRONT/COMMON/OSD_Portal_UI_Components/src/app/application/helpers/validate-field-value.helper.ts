import { FieldValidationType } from 'shared-types';
import { getRegularExpression, validateIdentification } from '.';
import { consoleLog } from 'library-generic'

export const validateFieldValue = (validationType: FieldValidationType, text: string) => {
    try {
        if (validationType === FieldValidationType.ruc) {
            return validateIdentification(text);
        } else if (RegExp(getRegularExpression(validationType)).exec(text?.toString?.())) {
            return true;
        }
        return false;
    } catch (error) {
        consoleLog('validateFieldValue_error', validationType)
        return false
    }
}