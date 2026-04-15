import { FieldValidationType } from 'shared-types';

const DEFAULT_REG_EXP = /[^]+$/;
const IPV4_OCTET = String.raw`(25[0-5]|2[0-4]\d|1\d{2}|[1-9]?\d)`;
const IPV4 = String.raw`${IPV4_OCTET}(\.${IPV4_OCTET}){3}`;
const IPV4_CIDR = String.raw`(?:\/([0-9]|[1-2][0-9]|3[0-2]))?`;

const IPV6_BLOCK = '[0-9a-fA-F]{1,4}';
const IPV6 = String.raw`
(
  (${IPV6_BLOCK}:){7}${IPV6_BLOCK}
  |(${IPV6_BLOCK}:){1,7}:
  |(${IPV6_BLOCK}:){1,6}:${IPV6_BLOCK}
  |(${IPV6_BLOCK}:){1,5}(:${IPV6_BLOCK}){1,2}
  |(${IPV6_BLOCK}:){1,4}(:${IPV6_BLOCK}){1,3}
  |(${IPV6_BLOCK}:){1,3}(:${IPV6_BLOCK}){1,4}
  |(${IPV6_BLOCK}:){1,2}(:${IPV6_BLOCK}){1,5}
  |${IPV6_BLOCK}:((:${IPV6_BLOCK}){1,6})
  |:((:${IPV6_BLOCK}){1,7}|:)
)
`.replaceAll(/\s+/g, '');

const IPV6_CIDR = String.raw`(?:\/([0-9]|[1-9][0-9]|1[0-1][0-9]|12[0-8]))?`;
const IP_WITH_OPTIONAL_CIDR = new RegExp(`^(${IPV4}${IPV4_CIDR}|${IPV6}${IPV6_CIDR})$`);

export const getRegularExpression = (validationType: FieldValidationType) => {
    switch (validationType) {
        case FieldValidationType.none:
            return DEFAULT_REG_EXP;
        case FieldValidationType.numeric:
            return /^\d+$/;
        case FieldValidationType.phone:
            return /^\+?\d{1,4}[-.\s]?(\(?\d{2,5}\)?)?[-.\s]?\d{2,4}([-.]?\d{2,4}){1,2}$/;
        case FieldValidationType.alphanumeric:
            return /^[0-9A-Za-záíúéóÁÍÚÉÓñÑ]+(?: [0-9A-Za-záíúéóÁÍÚÉÓñÑ]+)*$/;
        case FieldValidationType.identification:
            return /^\d{10}(\d{3})?$/;
        case FieldValidationType.onlyText:
            return /^\s*[A-Za-záíúéóÁÍÚÉÓñÑ]+(\s+[A-Za-záíúéóÁÍÚÉÓñÑ]+)*\s*$/;
        case FieldValidationType.emailFormat:
            return /^[a-zA-Z0-9]+(?:[._-][a-zA-Z0-9]+)*@[a-zA-Z0-9-]+(?:\.[a-zA-Z]{2,})+$/;
        case FieldValidationType.strongPassword:
            return /^(?=(.*[!@#$%^&*()_=+{};:,<.>]))(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{6,}$/;
        case FieldValidationType.decimal:
            return /^\d*(\.\d{0,2})?$/;
        case FieldValidationType.url:
            return /^(https?:\/\/)[\w.-]+(:\d+)?(\/[\w~:/?#@!$&'()*+,;=[\].-]*)?$/;
        case FieldValidationType.domain:
            return /^(?!:\/\/)([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}$/;
        case FieldValidationType.ip:
            return IP_WITH_OPTIONAL_CIDR;
        default:
            return DEFAULT_REG_EXP;
    }
};

export const getErrorMessageRegularExpression = (validationType: FieldValidationType) => {
    switch (validationType) {
        case FieldValidationType.none:
            return 'uiComponents.messageValidation.none';
        case FieldValidationType.numeric:
            return 'uiComponents.messageValidation.numeric';
        case FieldValidationType.phone:
            return 'uiComponents.messageValidation.phone';
        case FieldValidationType.equalPassword:
            return 'uiComponents.messageValidation.equalPassword';
        case FieldValidationType.alphanumeric:
            return 'uiComponents.messageValidation.alphanumeric';
        case FieldValidationType.identification:
            return 'uiComponents.messageValidation.identification';
        case FieldValidationType.onlyText:
            return 'uiComponents.messageValidation.onlyText';
        case FieldValidationType.ruc:
            return 'uiComponents.messageValidation.ruc';
        case FieldValidationType.emailFormat:
            return 'uiComponents.messageValidation.emailFormat';
        case FieldValidationType.strongPassword:
            return 'uiComponents.messageValidation.strongPassword';
        case FieldValidationType.decimal:
            return 'uiComponents.messageValidation.decimal';
        case FieldValidationType.url:
            return 'uiComponents.messageValidation.url';
        case FieldValidationType.domain:
            return 'uiComponents.messageValidation.domain';
        default:
            return 'uiComponents.messageValidation.default';
    }
};
