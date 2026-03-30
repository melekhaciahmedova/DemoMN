import { useCallback, useEffect, useState } from 'react';

import { MRT_RowData } from 'material-react-table';

interface UseTableSelectionProps<T extends MRT_RowData> {
    selectedRowIds?: string[];
    enableMultiSelect?: boolean;
    onSelectedRowsChange?: (ids: string[], rows: T[]) => void;
    getRowById: (id: string) => T | undefined;
}

export function useTableSelection<T extends MRT_RowData>({
    selectedRowIds,
    enableMultiSelect,
    onSelectedRowsChange,
    getRowById,
}: UseTableSelectionProps<T>) {
    const [selectedIds, setSelectedIds] = useState<string[]>(selectedRowIds ?? []);

    useEffect(() => {
        if (selectedRowIds) {
            setSelectedIds(selectedRowIds);
        }
    }, [selectedRowIds]);

    const applySelection = useCallback(
        (nextIds: string[]) => {
            setSelectedIds(nextIds);
            if (onSelectedRowsChange) {
                const rows = nextIds.map((id) => getRowById(id)).filter(Boolean) as T[];
                onSelectedRowsChange(nextIds, rows);
            }
        },
        [onSelectedRowsChange, getRowById]
    );

    const handleRowClick = useCallback(
        (rowId: string) => {
            const next = enableMultiSelect
                ? selectedIds.includes(rowId)
                    ? selectedIds.filter((id) => id !== rowId)
                    : [...selectedIds, rowId]
                : selectedIds.includes(rowId)
                  ? []
                  : [rowId];

            applySelection(next);
        },
        [enableMultiSelect, selectedIds, applySelection]
    );

    const handleContextMenu = useCallback(
        (rowId: string, e: React.MouseEvent) => {
            e.preventDefault();
            const next = enableMultiSelect
                ? selectedIds.includes(rowId)
                    ? selectedIds.filter((id) => id !== rowId)
                    : [...selectedIds, rowId]
                : selectedIds.includes(rowId)
                  ? []
                  : [rowId];

            applySelection(next);
        },
        [enableMultiSelect, selectedIds, applySelection]
    );

    return {
        selectedIds,
        setSelectedIds,
        applySelection,
        handleRowClick,
        handleContextMenu,
    };
}
