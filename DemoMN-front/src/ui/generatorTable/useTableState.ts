import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import React from 'react';
import { useParams, useSearchParams } from 'react-router';

import { authService } from '@/features/auth/services/auth/auth.service';

import { DEFAULT_COLUMNS, DEFAULT_CONFIG } from './defaults';
import { generateId } from './tableUtils';
import type {
    CellContents,
    ColumnTemplate,
    DragState,
    DroppedComponent,
    TableColumn,
    TableConfig,
    TableRow,
    UseTableStateOptions,
} from './types';

export interface UseTableStateReturn {
    columns: TableColumn[];
    config: TableConfig;
    editingCol: TableColumn | null;
    showSettings: boolean;
    showJson: boolean;
    dragState: DragState | null;
    setEditingCol: React.Dispatch<React.SetStateAction<TableColumn | null>>;
    setShowSettings: React.Dispatch<React.SetStateAction<boolean>>;
    setShowJson: React.Dispatch<React.SetStateAction<boolean>>;
    addColumn: () => void;
    saveColumn: (updated: TableColumn) => void;
    deleteColumn: (colId: string) => void;
    saveConfig: (newConfig: TableConfig) => void;
    updateColWidth: (colId: string, widthPx: number) => void;
    handleDragStart: (colId: string) => void;
    handleDragOver: (colId: string) => void;
    handleDrop: (toColId: string) => void;
    handleDragEnd: () => void;
    renameColumn: (id: string, title: string) => void;
    initialCellTemplates?: Record<string, ColumnTemplate>;
    initialRows?: TableRow[];
    addRow: () => void;
    updateCellValue: (rowId: string, colId: string, value: any) => void;
    cellContents: any;
    setCellContents: any;
    rows: any;
    cellTemplates: any;
    deleteRow: (rowId: string) => void;
}

export function useTableState({
    initialColumns = DEFAULT_COLUMNS,
    initialConfig = DEFAULT_CONFIG,
    initialCellTemplates = {},
    navigation,
    tabId,
    initialRows,
}: UseTableStateOptions = {}): UseTableStateReturn {
    const [columns, setColumns] = useState<TableColumn[]>(initialColumns);
    const [rows, setRows] = useState<TableRow[]>(initialRows ?? []);

    const [config, setConfig] = useState<TableConfig>(initialConfig);

    const { id } = useParams<{ id: string }>();
    const [searchParams] = useSearchParams();
    const canBefilter = rows.some((c) => c.addedRows || c.updatedRows || c.deletedRows);

    useEffect(() => {
        if (!id || canBefilter) return;
        (async () => {
            try {
                const filters: any = [
                    {
                        column: 'id',
                        navigation: navigation,
                        navigationIsCollection: false,
                        value: tabId || id,
                        filterOperation: 1,
                    },
                ];
                searchParams.forEach(
                    (v, k) =>
                        k.startsWith('filter_') &&
                        filters.push({ column: k.replace('filter_', ''), value: v, filterOperation: 1 })
                );
                const defaultFields = ['CreatedAt', 'UpdatedAt', 'IsDeleted', 'id'];

                const fields = [
                    ...columns.map((col) => {
                        if (col.columns && Array.isArray(col.columns)) {
                            return col.columns.map((c) => `${col.id}.${c.accessorKey}`);
                        }
                        return col.id;
                    }),
                    ...defaultFields,
                ].join(', ');
                const res = await authService.getTable(
                    config.title,
                    {
                        pageNumber: 1,
                        pageSize: 10,
                        sortBy: searchParams.get('sortBy'),
                        desc: searchParams.get('desc') === '1',
                        filters,
                    },
                    fields
                );
                const items = res?.data?.items || res?.data?.data?.items || [];
                setRows(items);
            } catch (e) {
                console.error(e);
            }
        })();
    }, [tabId, id, searchParams.get('sortBy'), searchParams.get('desc'), searchParams.get('filter')]);

    const addRow = useCallback(() => {
        const newRow: TableRow = {
            id: generateId(),
            ...columns.reduce((acc, c) => ({ ...acc, [c.id]: '' }), {}),
            addedRows: true,
            updatedRows: false,
        };
        setRows((prev) => [...prev, newRow]);
    }, [columns]);

    const deleteRow = useCallback((rowId: string) => {
        setRows(
            (prev) =>
                prev
                    .map((r) => {
                        if (r.id !== rowId) return r;
                        if (r.addedRows) return null;
                        return {
                            ...r,
                            deletedRows: true,
                        };
                    })
                    .filter(Boolean) as TableRow[]
        );
    }, []);
    const updateCellValue = useCallback((rowId: string, colId: string, value: any) => {
        setRows((prevRows) =>
            prevRows.map((r) => {
                if (r.id !== rowId) return r;
        const prevValue =initialRows?.find(x=>x.id==rowId)?.[colId] ?? "";
                const isAdded = r.addedRows;
                return {
                    ...r,
                    [colId]: value,
                    updatedRows: !isAdded && prevValue !== value,
                };
            })
        );
    }, []);

    const [cellContents, setCellContents] = useState<CellContents>(() => {
        const init: CellContents = {};
        initialColumns.forEach((col) => {
            init[col.id] = null;
        });
        return init;
    });

    const [cellTemplates, setCellTemplates] = useState<Record<string, ColumnTemplate>>(initialCellTemplates ?? {});

    const [editingCol, setEditingCol] = useState<TableColumn | null>(null);
    const [showSettings, setShowSettings] = useState<boolean>(false);
    const [showJson, setShowJson] = useState<boolean>(false);
    const [dragState, setDragState] = useState<DragState | null>(null);

    const prevConfigRef = useRef(initialConfig);
    useEffect(() => {
        if (prevConfigRef.current !== initialConfig) {
            prevConfigRef.current = initialConfig;
            setConfig(initialConfig);
        }
    }, [initialConfig]);

    const addColumn = useCallback((): void => {
        const newCol: TableColumn = {
            id: generateId(),
            title: `Sütun ${columns.length + 1}`,
            type: 'TextBox',
            gridWidth: 1,
            required: false,
            minLength: '',
            maxLength: '',
            pattern: '',
        };
        setColumns((prev) => [...prev, newCol]);
        setCellContents((prev) => ({ ...prev, [newCol.id]: null }));
    }, [columns.length]);

    const saveColumn = useCallback((updated: TableColumn): void => {
        setColumns((prev) => prev.map((c) => (c.id === updated.id ? updated : c)));
        setEditingCol(null);
    }, []);

    const renameColumn = (id: string, title: string) => {
        setColumns((cols) => cols.map((c) => (c.id === id ? { ...c, title } : c)));
    };
    const deleteColumn = useCallback(
        (colId: string): void => {
            if (columns.length <= 1) return;
            setColumns((prev) => prev.filter((c) => c.id !== colId));
            setCellContents((prev) => {
                const next = { ...prev };
                delete next[colId];
                return next;
            });
        },
        [columns.length]
    );

    const saveConfig = useCallback((newConfig: TableConfig): void => {
        setConfig(newConfig);
        setShowSettings(false);
    }, []);

    const updateColWidth = useCallback((colId: string, widthPx: number): void => {
        setColumns((prev) => prev.map((c) => (c.id === colId ? { ...c, widthPx } : c)));
    }, []);

    const handleDragStart = useCallback((colId: string): void => {
        setDragState({ from: colId, over: null });
    }, []);

    const handleDragOver = useCallback((colId: string): void => {
        setDragState((ds) => (ds ? { ...ds, over: colId } : ds));
    }, []);

    const handleDrop = useCallback((toColId: string): void => {
        setDragState((ds) => {
            if (!ds || ds.from === toColId) return null;
            setColumns((prev) => {
                const arr = [...prev];
                const fromIdx = arr.findIndex((c) => c.id === ds.from);
                const toIdx = arr.findIndex((c) => c.id === toColId);
                const [moved] = arr.splice(fromIdx, 1);
                arr.splice(toIdx, 0, moved);
                return arr;
            });
            return null;
        });
    }, []);

    const handleDragEnd = useCallback((): void => {
        setDragState(null);
    }, []);

    return {
        columns,
        renameColumn,
        config,
        editingCol,
        showSettings,
        showJson,
        dragState,
        setEditingCol,
        setShowSettings,
        setShowJson,
        addColumn,
        saveColumn,
        deleteColumn,
        saveConfig,
        updateColWidth,
        handleDragStart,
        handleDragOver,
        handleDrop,
        handleDragEnd,
        addRow,

        updateCellValue,
        cellContents,
        setCellContents,
        rows,
        cellTemplates,
        deleteRow,
    };
}
