export function buildGetRowId<T>(getRowId?: (originalRow: T, index?: number, parentRow?: any) => string) {
    return (originalRow: any, index: number, parentRow?: any) => {
        if (originalRow?.isSummaryRow) {
            return originalRow?.position === 'top' ? '__summary_top__' : '__summary_bottom__';
        }
        if (typeof getRowId === 'function') {
            return getRowId(originalRow as T, index, parentRow);
        }
        return String(originalRow?.id ?? originalRow?.Number ?? originalRow?.uniqueNumber ?? index);
    };
}
