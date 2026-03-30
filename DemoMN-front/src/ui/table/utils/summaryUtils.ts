import { MRT_RowData } from 'material-react-table';

import { useNestedValue } from '@/shared/hooks';

import { CustomMRTColumn } from '../types';

interface SummaryConfig {
    mode?: 'top' | 'bottom';
}

export function calculateSummaryRows<T extends MRT_RowData>(
    columns: CustomMRTColumn<T>[],
    data: T[],
    summaryConfig: SummaryConfig,
    isLoading: boolean
) {
    const summaryMode = summaryConfig.mode;
    const summaryTopRow: Record<string, any> = { id: '__summary_top__', isSummaryRow: true, position: 'top' };
    const summaryBottomRow: Record<string, any> = { id: '__summary_bottom__', isSummaryRow: true, position: 'bottom' };

    let hasTopSummary = false;
    let hasBottomSummary = false;

    if (!isLoading && Array.isArray(data) && data.length > 0) {
        columns
            .filter((col) => !!col.accessorKey && (col as any).enableSummary === true)
            .forEach((col) => {
                const key = col.accessorKey as string;

                const sum = data.reduce((acc, row) => {
                    const val = useNestedValue(row, key);
                    return acc + (typeof val === 'number' ? val : !isNaN(Number(val)) ? Number(val) : 0);
                }, 0);

                if (summaryMode === 'top') {
                    summaryTopRow[key] = sum;
                    hasTopSummary = true;
                } else if (summaryMode === 'bottom') {
                    summaryBottomRow[key] = sum;
                    hasBottomSummary = true;
                }
            });
    }

    return {
        summaryTopRow,
        summaryBottomRow,
        hasTopSummary,
        hasBottomSummary,
    };
}

export function buildFinalData<T extends MRT_RowData>(
    data: T[],
    summaryTopRow: Record<string, any>,
    summaryBottomRow: Record<string, any>,
    hasTopSummary: boolean,
    hasBottomSummary: boolean,
    isInfinite: boolean,
    isLoading?: boolean
) {
    const loadingRow: Record<string, any> = { id: '__loading__', isLoadingRow: true };

    return [
        ...(hasTopSummary ? [summaryTopRow] : []),
        ...(Array.isArray(data) ? data : []),
        ...(hasBottomSummary ? [summaryBottomRow] : []),
        ...(isInfinite && isLoading ? [loadingRow] : []),
    ];
}
