import React, { useCallback, useRef, useState } from 'react';

import { SearchIcon } from '@/shared/icons';

import { IconDrag } from './Icons';
import type { TableHeaderProps } from './types';

const MIN_COL_PX = 60;

export const TableHeader: React.FC<TableHeaderProps> = ({
    columns,
    config,
    isGenerator,
    dragState,
    onDragStart,
    onDragOver,
    onDrop,
    onDragEnd,
    onColWidthChange,
    onColTitleChange,
    onFilter,
    onSort,
}) => {
    const hs = config.headerStyle;
    const [sortState, setSortState] = useState<{ columnId: string | null; direction: 'asc' | 'desc' | null }>({
        columnId: null,
        direction: null,
    });
    const [filterState, setFilterState] = useState<Record<string, string>>({});
    const [showFilter, setShowFilter] = useState<Record<string, boolean>>({});

    const baseThStyle: React.CSSProperties = {
        background: hs?.backgroundColor,
        color: hs?.color,
        fontWeight: hs?.fontWeight,
        whiteSpace: hs?.textWrap ? 'normal' : 'nowrap',
        textAlign: hs?.textAlign,
        position: 'relative',
        userSelect: 'none',
        overflow: 'visible',
    };

    const resizingColRef = useRef<string | null>(null);
    const resizeStartX = useRef<number>(0);
    const resizeStartW = useRef<number>(0);
    const thRefs = useRef<Record<string, HTMLTableCellElement | null>>({});

    const debounce = (fn: Function, delay = 300) => {
        let timer: any;
        return (...args: any[]) => {
            clearTimeout(timer);
            timer = setTimeout(() => fn(...args), delay);
        };
    };

    const handleResizePointerDown = useCallback(
        (e: React.PointerEvent, colId: string) => {
            e.preventDefault();
            e.stopPropagation();

            const th = thRefs.current[colId];
            if (!th) return;

            resizingColRef.current = colId;
            resizeStartX.current = e.clientX;
            resizeStartW.current = th.getBoundingClientRect().width;
            (e.target as HTMLElement).setPointerCapture(e.pointerId);

            const onPointerMove = (ev: PointerEvent) => {
                if (resizingColRef.current !== colId) return;
                const newW = Math.max(MIN_COL_PX, resizeStartW.current + ev.clientX - resizeStartX.current);
                th.style.width = `${newW}px`;
                th.style.minWidth = `${newW}px`;
            };

            const onPointerUp = (ev: PointerEvent) => {
                if (resizingColRef.current !== colId) return;
                const newW = Math.max(MIN_COL_PX, resizeStartW.current + ev.clientX - resizeStartX.current);
                resizingColRef.current = null;
                document.body.style.cursor = '';
                onColWidthChange(colId, Math.round(newW));
                (e.target as HTMLElement).releasePointerCapture(e.pointerId);
                document.removeEventListener('pointermove', onPointerMove);
                document.removeEventListener('pointerup', onPointerUp);
            };

            document.body.style.cursor = 'col-resize';
            document.addEventListener('pointermove', onPointerMove);
            document.addEventListener('pointerup', onPointerUp);
        },
        [onColWidthChange]
    );

    const toggleSort = (colId: string) => {
        setShowFilter({});
        setSortState((prev) => {
            let nextDir: 'asc' | 'desc' | null = 'asc';
            if (prev.columnId === colId) {
                if (prev.direction === 'asc') nextDir = 'desc';
                else if (prev.direction === 'desc') nextDir = null;
                else nextDir = 'asc';
            }
            const next = { columnId: nextDir ? colId : null, direction: nextDir };
            onSort?.(colId, nextDir);
            return next;
        });
    };

    const handleFilterChange = useCallback(
        debounce((colId: string, value: string) => {
            onFilter?.(colId, value);
        }, 300),
        [onFilter]
    );

    return (
        <thead>
            <tr>
                <th style={{ ...baseThStyle, textAlign: 'center' }}>№</th>
                {columns.map((col) => {
                    const isDragOver = dragState?.over === col.id;
                    const colW = col.widthPx;
                    const filterValue = filterState[col.id] || '';
                    const showInput = showFilter[col.id] || false;

                    return (
                        <th
                            key={col.id}
                            ref={(el) => {
                                thRefs.current[col.id] = el;
                            }}
                            className={isDragOver ? 'thDragOver' : ''}
                            draggable={isGenerator}
                            onDragStart={isGenerator ? () => onDragStart(col.id) : undefined}
                            onDragOver={
                                isGenerator
                                    ? (e) => {
                                          e.preventDefault();
                                          onDragOver(col.id);
                                      }
                                    : undefined
                            }
                            onDrop={
                                isGenerator
                                    ? (e) => {
                                          e.preventDefault();
                                          onDrop(col.id);
                                      }
                                    : undefined
                            }
                            onDragEnd={isGenerator ? onDragEnd : undefined}
                            style={{
                                ...baseThStyle,
                                ...(colW ? { width: colW, minWidth: colW } : {}),
                            }}
                        >
                            <div
                                className="tableHeadCell"
                                style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}
                            >
                                <span
                                    style={{
                                        cursor: isGenerator ? 'text' : 'default',
                                        overflow: 'hidden',
                                        textOverflow: 'ellipsis',
                                        whiteSpace: 'nowrap',
                                        display: 'inline-block',
                                        width: '100%',
                                    }}
                                >
                                    {col.title}
                                    {col.required && <span style={{ color: '#ef4444', marginLeft: 2 }}>*</span>}
                                </span>

                                {col.canFilter && (
                                    <span
                                        className="filterIcon"
                                        title="Filter"
                                        style={{ cursor: 'pointer', padding: 4 }}
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            setShowFilter((prev) => ({ ...prev, [col.id]: !prev[col.id] }));
                                        }}
                                    >
                                        <SearchIcon />
                                    </span>
                                )}

                                {col.canSort && (
                                    <span
                                        className="sortIcon"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            toggleSort(col.id);
                                        }}
                                        style={{ cursor: 'pointer', padding: 4 }}
                                    >
                                        {sortState.columnId === col.id
                                            ? sortState.direction === 'asc'
                                                ? '▲'
                                                : sortState.direction === 'desc'
                                                  ? '▼'
                                                  : '⇅'
                                            : '⇅'}
                                    </span>
                                )}
                            </div>

                            {col.canFilter && (
                                <div className={`filterInputWrapper ${showInput ? 'open' : ''}`}>
                                    <input
                                        type="text"
                                        value={filterValue}
                                        placeholder="Filter..."
                                        className="filterInput"
                                        onChange={(e) => {
                                            setFilterState((prev) => ({ ...prev, [col.id]: e.target.value }));
                                            handleFilterChange(col.id, e.target.value);
                                        }}
                                    />
                                </div>
                            )}

                            {isGenerator && (
                                <div
                                    className="colResizeHandle"
                                    title="Sütun enini dəyiş"
                                    onPointerDown={(e) => handleResizePointerDown(e, col.id)}
                                    style={{
                                        position: 'absolute',
                                        right: 0,
                                        top: 0,
                                        height: '100%',
                                        width: 6,
                                        cursor: 'col-resize',
                                        zIndex: 10,
                                    }}
                                />
                            )}
                        </th>
                    );
                })}
            </tr>
        </thead>
    );
};
