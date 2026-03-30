import React, { forwardRef, useCallback, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router';

import { TableComponent } from './TableComponent';
import { generateId } from './tableUtils';

type DroppedComponent = {
    type: string;
    label: string;
};

const BLOCKED_TYPES = new Set(['table', 'datetime', 'daterange', 'datetimepicker', 'time']);

const GeneratorTableItem = forwardRef<HTMLDivElement, any>((props, ref) => {
    const { col, row, colSpan, rowSpan, style, item, onChange, navigation, tabId } = props;

    const [searchParams, setSearchParams] = useSearchParams();

    const cellContents = useMemo(() => {
        return (item?.inputProps?.tableCellContents ?? {}) as Record<string, DroppedComponent | null>;
    }, [item?.inputProps?.tableCellContents]);

    const tableConfig = useMemo(() => {
        return item?.inputProps?.tableConfig ?? undefined;
    }, [item?.inputProps?.tableConfig]);

    const setCell = useCallback(
        (colId: string, comp: DroppedComponent | null) => {
            const next = { ...(item.inputProps ?? {}) };
            const prevMap = (next.tableCellContents ?? {}) as Record<string, DroppedComponent | null>;
            next.tableCellContents = { ...prevMap, [colId]: comp };
        },
        [item.inputProps]
    );

    const handleCellDrop = useCallback(
        (colId: string, comp: DroppedComponent) => {
            if (BLOCKED_TYPES.has(comp.type.toLowerCase())) return;
            setCell(colId, comp);
        },
        [setCell]
    );

    const handleCellClear = useCallback(
        (colId: string) => {
            setCell(colId, null);
        },
        [setCell]
    );

    return (
        <div
            ref={ref}
            style={{
                ...(style || {}),
                gridColumn: `${col} / span ${colSpan}`,
                gridRow: `${row} / span ${rowSpan}`,
                width: '100%',
                height: '100%',
                position: 'relative',
                zIndex: 2,
                overflow: 'visible',
                outline: item.selection ? '2px solid #722BFF' : 'none',
                outlineOffset: -2,
                borderRadius: 4,
                boxSizing: 'border-box',
            }}
        >
            <TableComponent
                tableId={item.id}
                initialColumns={item.columns}
                isGenerator={false}
                enableInternalResize={false}
                initialConfig={tableConfig}
                cellContents={cellContents}
                onCellDrop={handleCellDrop}
                onCellClear={handleCellClear}
                navigation={navigation}
                tabId={tabId}
                initialRows={item.rows}
                onChange={(tableState: any) => {
                    const allRows = tableState?.rows ?? [];

                    const activeRows = allRows;

                    const mappedRows = activeRows.map((row: any) => {
                        const r: any = {
                            id: row.id,
                            addedRows: row.addedRows || false,
                            updatedRows: row.updatedRows || false,
                            deletedRows: row.deletedRows || false,
                        };

                        item.columns?.forEach((col: any) => {
                            r[col.id] = row[col.id] ?? '';
                        });

                        return r;
                    });
                    onChange(mappedRows);
                }}
                onSort={(colId, direction) => {
                    searchParams.set('sortBy', colId);
                    searchParams.set('desc', direction === 'desc' ? '1' : '0');
                    setSearchParams(searchParams);
                }}
                onFilter={(colId, value) => {
                    searchParams.set(`filter_${colId}`, value);
                    searchParams.set('filter', 'true');
                    setSearchParams(searchParams);
                }}
            />
        </div>
    );
});

export default GeneratorTableItem;
