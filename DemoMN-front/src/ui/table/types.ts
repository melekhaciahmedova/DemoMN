import { Dispatch, SetStateAction } from 'react';

import { MRT_ColumnDef, MRT_Row, MRT_RowData } from 'material-react-table';

export type CustomMRTColumn<T extends MRT_RowData> = MRT_ColumnDef<T> & {
    enableSummary?: boolean;
    placeholder?: string;
    filterVariant?: string;
    filterSelectOptions?: { label: string; value: any }[];
    endpoint?: string;
    columns?: string;
};

// table/types.ts
export interface RowContextMenu<T = any> {
    items: {
        label: React.ReactNode;
        value: string;
        onClick: (rowId: string) => void;
        disabled?: boolean;
    }[];
}

export type TableProps<T extends MRT_RowData = MRT_RowData> = {
    state?: 'pending' | 'success' | 'error' | 'idle';
    columns: CustomMRTColumn<T>[];
    data: T[];
    showColumnFilters?: boolean;
    workWithLink?: boolean;
    isLoading?: boolean;
    enableCheckbox?: boolean;
    rowCheckboxSelectState?: string[];
    setRowCheckboxSelect?: Dispatch<SetStateAction<string[]>>;
    getRowId?: (originalRow: T, index?: number, parentRow?: MRT_Row<T>) => string;
    getRowProps?: (row: MRT_Row<T>) => React.HTMLAttributes<HTMLTableRowElement>;
    enableRowNumbers?: boolean;
    onRowDoubleClick?: (row: T) => void;
    enableMultiSelect?: boolean;
    enableColumnOrdering?: boolean;
    onColumnOrderChange?: (newOrder: string[]) => void;
    columnOrderState?: string[];
    enableColumnResizing?: boolean;
    onColumnSizingChange?: (columnSizing: Record<string, number>) => void;
    enableColumnActions?: boolean;
    tableKey: string;
    enableColumnActionsCustom?: boolean;
    enableColumnFilter?: boolean;
    highlightedRowIds?: string[];
    isConfigCollapsed?: boolean;
    onSelectedRowsChange?: (ids: string[], rows: T[]) => void;
    selectedRowIds?: string[];
    fetchMoreData?: any;
    totalFetched?: any;
    isInfinite?: any;
    totalDBRowCount?: any;
    enableGrabScroll?: boolean;
    enableContextMenu?: boolean;
    rowContextMenu?: RowContextMenu<T>;
};
