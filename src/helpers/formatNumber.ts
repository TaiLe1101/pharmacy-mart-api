/**
 * Format a number with thousands separators
 * @param number Number to format
 * @param locale Locale to use for formatting (default: 'vi-VN')
 * @returns Formatted number string
 */
export const formatNumber = (
    number: number,
    locale: string = 'vi-VN',
): string => {
    return new Intl.NumberFormat(locale, {
        maximumFractionDigits: 0,
    }).format(number);
};
