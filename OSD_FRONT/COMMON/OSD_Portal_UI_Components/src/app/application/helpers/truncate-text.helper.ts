export const truncateText = (text: any, maxLength: number = 70): string => {

    try {
        if (typeof maxLength !== 'number' || isNaN(maxLength) || maxLength <= 0 || !isFinite(maxLength)) {
            return '';
        }

        if (typeof text !== 'string') text = `${text || ''}`

        text = text.trim().replace(/\s+/g, ' ');

        if (!text) return '';
    } catch (error) {
        text = ''
    }
    if (text.length <= maxLength) return text;

    let truncated = text.slice(0, maxLength);

    const lastSpaceIndex = truncated.lastIndexOf(' ');
    if (lastSpaceIndex > 0) {
        truncated = truncated.slice(0, lastSpaceIndex);
    }

    return truncated + '...';

};

export const extractDomain = (url: string): string => {
    const regex = /^(https?:\/\/)([\w.-]+)(:\d+)?/;
    const match = regex.exec(url);
    return match ? match[2] : '';
};

export const textToUrlPath = (text: string = ''): string => {
    const auxText = text?.trim?.()?.length > 0 ? text : ''
    return auxText
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-zA-Z0-9\s/-]/g, '')
        .trim()
        .replace(/\s+/g, '-')
        .replace(/-+/g, '-')
        .toLowerCase();
};