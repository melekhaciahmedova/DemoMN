import React, { useEffect, useMemo } from 'react';

import { ColumnEditorModal } from './ColumnManager';
import { TableBody } from './TableBody';
import { TableHeader } from './TableHeader';
import { TableHeading } from './TeableHeading';
import {
    COL_UNIT_PX,
    DEFAULT_COLUMNS,
    DEFAULT_CONFIG,
    DEFAULT_GRID_COL_PX,
    DEFAULT_GRID_SPAN,
    MAX_GRID_SPAN,
    MIN_GRID_SPAN,
} from './defaults';
import './tableStyles.css';
import type { TableComponentProps } from './types';
import { useTableResize } from './useTableResize';
import { useTableState } from './useTableState';

export const TableComponent: React.FC<TableComponentProps> = ({
    initialColumns = DEFAULT_COLUMNS,
    initialConfig = DEFAULT_CONFIG,
    isGenerator = true,
    gridSpan = DEFAULT_GRID_SPAN,
    gridColPx = DEFAULT_GRID_COL_PX,
    onGridSpanChange,
    tableId,
    enableInternalResize = false,
    onChange,
    onFilter,
    navigation,
    tabId,
    onSort,
    initialRows,
}) => {
    const s = useTableState({ initialColumns, initialConfig, navigation, tabId, initialRows });

    const resizeEnabled = Boolean(isGenerator && enableInternalResize);
    const resize = useTableResize({
        initialSpan: gridSpan,
        gridColPx,
        minSpan: MIN_GRID_SPAN,
        maxSpan: MAX_GRID_SPAN,
        onSpanChange: onGridSpanChange,
    });

    const handleAddRow = () => {
        s.addRow();
    };
    const snapSpan = Math.min(Math.max(Math.round(resize.widthPx / gridColPx), MIN_GRID_SPAN), MAX_GRID_SPAN);

    const handleColTitleChange = (id: string, title: string) => {
        s.renameColumn(id, title);
    };

    useMemo(() => {
        onChange?.({ columns: s.columns, rows: s.rows, config: s.config });
    }, [s.rows]);

    const inner = (
        <div
            className="tableWrapper"
            onPointerDown={(e: React.PointerEvent) => {
                e.stopPropagation();
            }}
        >
            <div className="tableContainer">
                <TableHeading
                    isGenerator={isGenerator}
                    onAddColumn={s.addColumn}
                    columns={s.columns}
                    onAddRow={handleAddRow}
                />

                <div className="tableScrollX">
                    <div
                        className="tableScrollY"
                        style={{
                            maxHeight: s.config.maxHeight > 0 ? `${s.config.maxHeight}px` : 'none',
                        }}
                    >
                        <table className="styledTable">
                            <colgroup>
                                <col style={{ width: 48, minWidth: 48 }} />
                                {s.columns.map((col) => {
                                    const w = col.widthPx ?? col.gridWidth * COL_UNIT_PX;
                                    return <col key={col.id} style={{ width: w, minWidth: Math.round(w * 0.75) }} />;
                                })}
                            </colgroup>

                            <TableHeader
                                columns={s.columns}
                                config={s.config}
                                isGenerator={isGenerator}
                                dragState={s.dragState}
                                onDragStart={s.handleDragStart}
                                onDragOver={s.handleDragOver}
                                onDrop={s.handleDrop}
                                onDragEnd={s.handleDragEnd}
                                onColWidthChange={s.updateColWidth}
                                onColTitleChange={handleColTitleChange}
                                onFilter={onFilter}
                                onSort={onSort}
                            />

                            <TableBody
                                columns={s.columns}
                                config={s.config}
                                tableId={tableId}
                                rows={s.rows.filter((r: any) => !r.deletedRows)}
                                cellContents={s.cellContents}
                                updateCellValue={s.updateCellValue}
                                deleteRow={s.deleteRow}
                            />
                        </table>
                    </div>
                </div>
            </div>

            {s.editingCol && (
                <ColumnEditorModal column={s.editingCol} onSave={s.saveColumn} onClose={() => s.setEditingCol(null)} />
            )}
        </div>
    );

    if (!resizeEnabled) {
        return (
            <div className="tableResizeWrapper" style={{ width: '100%', height: '100%' }}>
                {inner}
            </div>
        );
    }

    return (
        <div
            className={`tableResizeWrapper${resize.isResizing ? ' tableResizingActive' : ''}`}
            style={{ width: resize.widthPx, height: '100%' }}
        >
            {inner}

            {isGenerator && (
                <div
                    className={`tableResizeHandle${resize.isResizing ? ' tableResizeHandleActive' : ''}`}
                    onPointerDown={(e) => {
                        e.stopPropagation();
                        resize.handleMouseDown(e as any);
                    }}
                    title={`Genişlik: ${resize.currentSpan}/12 grid`}
                >
                    {resize.isResizing && <div className="tableResizeSnapBadge">{snapSpan} / 12</div>}
                </div>
            )}
        </div>
    );
};
