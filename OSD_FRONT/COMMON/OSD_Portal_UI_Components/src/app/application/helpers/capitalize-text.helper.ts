export const capitalizeText = (text: string, eachWord?: boolean): string => {
    if (!text?.trim?.()) return '';

    return eachWord
        ? text
            .split(/\s+/)
            .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
            .join(' ')
        : text.replace(/^(\w)/, match => match.toUpperCase());
};