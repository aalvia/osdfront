import { consoleLog } from 'library-generic'

export const validateIdentification = (identification: string) => {
    let valid = false;
    try {
        if (identification.length === 13) {
            const firstTwoDigit = parseInt(`${identification[0]}${identification[1]}`, 10);
            const thirdDigit = parseInt(identification[2], 10);
            const typeRuc = validateTypeRuc(thirdDigit);
            const lastDigits = identification.substring((typeRuc === 'PUBLIC' ? 9 : 10), 13);
            const auxCoefficientValIdentification = getCoefficientByTypeRuc(typeRuc);
            const verificationDigit = getVerificationDigitByTypeRuc(typeRuc)
            if ((firstTwoDigit >= 1 && firstTwoDigit <= 22) && (lastDigits !== '000' && lastDigits !== '0000')) {
                valid = validateCoefficientValIdentification(
                    identification,
                    auxCoefficientValIdentification,
                    verificationDigit,
                    typeRuc
                )
            }
        }
        if (identification?.length === 10) {
            valid = dniValidator(identification)
        }
        return valid
    } catch (error) {
        consoleLog('validateIdentification', error)
        return false;
    }
}

const dniValidator = (identification: string) => {
    let valid = false
    try {
        if (identification.length === 10) {
            const firstTwoDigit = parseInt(`${identification[0]}${identification[1]}`, 10);
            const thirdDigit = parseInt(identification[2], 10);
            const coefficientValIdentification = [2, 1, 2, 1, 2, 1, 2, 1, 2];
            if (firstTwoDigit > 0 && firstTwoDigit <= 24 && thirdDigit < 6) {
                let sum = 0;
                coefficientValIdentification.forEach((coefficient, indexCoefficient) => {
                    const result = (coefficient * parseInt(identification[indexCoefficient]))
                    sum = sum + (result >= 10 ? result - 9 : result);
                });
                const topTen = sum - (sum % 10) + 10;
                const checker = topTen - sum;
                if (
                    (identification[identification.length - 1] === "0" && checker === 10) ||
                    (identification[identification.length - 1] === `${checker}`)) {
                    valid = true
                }
            }
        }
        return valid
    } catch (error) {
        consoleLog('dniValidator', error);
        return false
    }
}

const validateCoefficientValIdentification = (
    identification: string,
    auxCoefficientValIdentification: number[],
    verificationDigit: number,
    typeRuc: string
) => {
    let valid = false;
    let sum = 0;
    auxCoefficientValIdentification.forEach((coefficient, indexCoefficient) => {
        const result = (coefficient * parseInt(identification[indexCoefficient]));
        let validateResult: number;
        if (typeRuc === 'NATURAL') {
            let auxResult: string = `${result}`;
            validateResult = result > 9 ? (parseInt(auxResult[0], 10) + parseInt(auxResult[1], 10)) : result
        } else {
            validateResult = result;
        }
        sum = sum + validateResult;
    });
    const residue = sum % (typeRuc === 'NATURAL' ? 10 : 11);
    const subtract = (typeRuc === 'NATURAL' ? 10 : 11) - residue;
    if ((`${subtract}` === identification[verificationDigit]) || (`${subtract}` === '0' && identification[verificationDigit] === '0')) {
        valid = true;
    }
    return valid;
}

const validateTypeRuc = (thirdDigit: number) => {
    if (thirdDigit < 6) {
        return 'NATURAL';
    } else if (thirdDigit === 6 || thirdDigit === 9) {
        switch (thirdDigit) {
            case 6: return 'PUBLIC';
            case 9: return 'PRIVATE';
            default: return 'PUBLIC';
        }
    }
}

const getCoefficientByTypeRuc = (typeRuc: 'PUBLIC' | 'PRIVATE' | 'NATURAL' | undefined) => {
    switch (typeRuc) {
        case 'NATURAL': return [2, 1, 2, 1, 2, 1, 2, 1, 2];
        case 'PRIVATE': return [4, 3, 2, 7, 6, 5, 4, 3, 2];
        case 'PUBLIC': return [3, 2, 7, 6, 5, 4, 3, 2];
        default: return [];
    }
}

const getVerificationDigitByTypeRuc = (typeRuc: 'PUBLIC' | 'PRIVATE' | 'NATURAL' | undefined) => {
    switch (typeRuc) {
        case 'NATURAL': return 9;
        case 'PRIVATE': return 9;
        case 'PUBLIC': return 8;
        default: return 0;
    }
}