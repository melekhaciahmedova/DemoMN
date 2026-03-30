import { EllipsisWithTooltip } from '@/ui/ellipsisWithTooltip';

import { buildCellStyle, getRowBackgroundColor } from '../utils/styleUtils';
import { LoadingCell } from './LoadingCell';

interface BuildBodyCellPropsParams {
    cell: any;
    row: any;
    column: any;
    table: any;
    config: any;
    tableKey: string;
    selectedColumnKey: string | null;
    selectedIds: string[];
    hoveredRowId: string | null;
    filterDataState: any;
    isInfinite: boolean;
    hasTopSummary: boolean;
}

export function buildBodyCellProps({
    cell,
    row,
    column,
    table,
    config,
    tableKey,
    selectedColumnKey,
    selectedIds,
    hoveredRowId,
    filterDataState,
    isInfinite,
    hasTopSummary,
}: BuildBodyCellPropsParams) {
    if (row.original?.isLoadingRow) {
        return {
            colSpan: table.getAllLeafColumns().length,
            children: <LoadingCell />,
            style: { textAlign: 'center' },
        };
    }

    const columnId = cell.column.columnDef.accessorKey || cell.column.id;
    const isSummaryRow = row.original?.isSummaryRow;
    const isColSelected = selectedColumnKey === column?.id;
    const isRowSelected = selectedIds.includes(row.id);

    const allLeaf = table.getAllLeafColumns();
    const colIdx = allLeaf.findIndex((c: any) => c.id === column.id);
    const isFirst = colIdx === -1;
    const isLast = colIdx === allLeaf.length - 1;

    const tableColumnConfig = config.tables?.[tableKey]?.columns?.[columnId];
    const styleConfig = tableColumnConfig?.config?.style || {};

    const rowCfg = config.tables?.[tableKey]?.row || {};
    const stripeStyle = rowCfg?.stripeStyle ?? 'plain';
    const mergedText = rowCfg.text || {};
    const mergedCell = rowCfg.cell || {};
    const mergedBorder = rowCfg.border || {};

    const backgroundColor = getRowBackgroundColor(
        isRowSelected,
        hoveredRowId === row.id,
        row.index,
        stripeStyle,
        mergedCell.backgroundColor,
        styleConfig.backgroundColor
    );

    const style = buildCellStyle(
        backgroundColor,
        styleConfig,
        mergedText,
        rowCfg,
        mergedBorder,
        isColSelected,
        selectedColumnKey,
        isRowSelected,
        isFirst,
        isLast
    );

    const value = String(cell.getValue() ?? '');

    if (columnId === 'mrt-row-numbers') {
        if (isSummaryRow) return { children: 'CƏM', style };
        const base = isInfinite ? 0 : (filterDataState?.skip || 0) * (filterDataState?.take || 0);
        const displayIndex = row.index + 1 + base - (hasTopSummary ? 1 : 0);
        return { children: displayIndex, style };
    }

    if (column.id === 'mrt-row-select') {
        return { style };
    }

    if (column.id === 'actions') {
        return { style };
    }

    return {
        style,
        children: <EllipsisWithTooltip value={value} />,
    };
}
