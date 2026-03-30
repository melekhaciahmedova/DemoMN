import { useCallback, useMemo, useState } from 'react';

import { MaterialReactTable, useMaterialReactTable } from 'material-react-table';
import { MRT_RowData } from 'material-react-table';
import { MRT_Localization_AZ } from 'material-react-table/locales/az';

import { ArrowDownIcon } from '@/shared/icons';

import ContextMenu from '../context-menu';
import { BottomToolbar } from './components/BottomToolbar';
import { buildBodyCellProps } from './components/builBodyCellProps';
import { buildColumnsWithFilter } from './components/buildColumnsWithFilter';
import { buildDisplayColumnDefOptions } from './components/buildDisplayColumnDefOptions';
import { buildHeadCellProps } from './components/buildHeadCellprops';
import { buildRowProps } from './components/buildRowProps';
import CustomColumnMenu from './customColumnMenu';
import { buildGetRowId } from './hooks/buildGetRowId';
import { useColumnOrder } from './hooks/useColumnOrder';
import { useDragScroll } from './hooks/useDragScroll';
import { useInfiniteScroll } from './hooks/useInfiniteScroll';
import { useTableInitialization } from './hooks/useTableInitialization';
import { useTableSelection } from './hooks/useTableSelection';
import { useTableContext } from './table-context';
import './table.css';
import styles from './table.module.css';
import { idsToRowSel, rowSelToIds } from './table.utils';
import { useTableConfig } from './tableConfigContext';
import { TableProps } from './types';
import { getPinnedLeftColumns } from './utils/pinnedColumnsUtils';
import { buildFinalData, calculateSummaryRows } from './utils/summaryUtils';

const customLocalization = {
    ...MRT_Localization_AZ,
    noRecordsToDisplay: 'Məlumat tapılmadı',
    rowNumber: '№',
};

function Table<T extends MRT_RowData = MRT_RowData>({
    state,
    columns,
    data,
    workWithLink = false,
    enableCheckbox,
    rowCheckboxSelectState = [],
    setRowCheckboxSelect,
    getRowId,
    getRowProps,
    isInfinite = false,
    columnOrderState,
    onRowDoubleClick,
    enableRowNumbers = true,
    enableMultiSelect = false,
    enableColumnOrdering = false,
    fetchMoreData,
    enableColumnResizing = false,
    enableColumnActions = false,
    enableColumnActionsCustom = true,
    totalDBRowCount,
    totalFetched,
    isConfigCollapsed = false,
    enableColumnFilter = true,
    onColumnSizingChange,
    tableKey,
    onSelectedRowsChange,
    onColumnOrderChange,
    selectedRowIds,
    rowContextMenu,
    enableGrabScroll = true,
    enableContextMenu = true,
    ...props
}: TableProps<T>) {
    const [activeMenuColumn, setActiveMenuColumn] = useState<any>(null);
    const [hoveredRowId, setHoveredRowId] = useState<string | null>(null);

    const { config, updateConfig } = useTableConfig();
    const { ref: dragRef, onPointerDown } = useDragScroll();

    const {
        onColumnFiltersChange,
        filterDataState,
        onSortChange,
        columnSizing,
        setColumnSizing,
        initializeOrdering,
        setTableOrdering,
        tableOrdering,
        showColumnFilters,
        setShowColumnFilters,
        columnVisibility,
        setColumnVisibility,
        initializeVisibility,
        selectedColumnKey,
        setSelectedColumnKey,
    } = useTableContext();

    const isLoadingOverall = state === 'pending' || props.isLoading;
    const [ctxMenu, setCtxMenu] = useState<{
        rowId: string;
        x: number;
        y: number;
    } | null>(null);

    const table = useMaterialReactTable<T>({
        columns: [],
        data: [],
        manualFiltering: true,
        manualPagination: true,
        manualSorting: true,
        enableColumnActions: false,
    });

    const canonicalGetRowId = useMemo(() => buildGetRowId(getRowId), [getRowId]);

    const getRowById = useCallback(
        (id: string) => data.find((row, index) => canonicalGetRowId(row, index) === id),
        [data, canonicalGetRowId]
    );

    const { selectedIds, applySelection, handleRowClick, handleContextMenu } = useTableSelection<T>({
        selectedRowIds,
        enableMultiSelect,
        onSelectedRowsChange,
        getRowById,
    });

    const { fetchMoreOnBottomReached } = useInfiniteScroll({
        isLoading: props.isLoading,
        isInfinite,
        totalFetched,
        totalDBRowCount,
        fetchMoreData,
    });

    const configOrderObj = config.tables?.[tableKey]?.columnsOrder || {};
    const { effectiveColumnOrder } = useColumnOrder({
        enableCheckbox,
        columnOrderState,
        configOrderObj,
    });

    useTableInitialization({
        columns,
        isConfigCollapsed,
        initializeVisibility,
        initializeOrdering,
        setSelectedColumnKey,
        setShowColumnFilters,
    });

    const columnsWithFilter = buildColumnsWithFilter({
        columns,
        config,
        tableKey,
        selectedColumnKey,
        filterDataState,
        onColumnFiltersChange,
        isConfigCollapsed,
        setSelectedColumnKey,
        enableColumnActionsCustom,
        setActiveMenuColumn,
        enableColumnOrdering,
        enableColumnResizing,
        enableColumnFilter,
        setShowColumnFilters,
    });

    const tableConfig = config.tables?.[tableKey] || {};
    const summaryRowConfig = tableConfig.columns?.summaryRow || {};

    const { summaryTopRow, summaryBottomRow, hasTopSummary, hasBottomSummary } = calculateSummaryRows(
        columns,
        data,
        summaryRowConfig,
        isLoadingOverall
    );

    const finalData = buildFinalData(
        data,
        summaryTopRow,
        summaryBottomRow,
        hasTopSummary,
        hasBottomSummary,
        isInfinite,
        props.isLoading
    );

    const pinnedLeftColumns = getPinnedLeftColumns(enableCheckbox, config.tables?.[tableKey]);

    const displayColumnDefOptions = buildDisplayColumnDefOptions({ selectedIds, table });

    const finalTable = useMaterialReactTable<T>({
        columns: columnsWithFilter,
        data: finalData,
        manualFiltering: true,
        manualPagination: true,
        manualSorting: true,
        enableColumnActions: enableColumnActions,
        enableColumnFilters: true,
        enableColumnOrdering: enableColumnOrdering,
        enableSorting: false,
        enableColumnResizing: enableColumnResizing,
        muiTableContainerProps: {
            className: styles.tableContainer,
            ref: enableGrabScroll ? dragRef : undefined,

            onPointerDown: (e: React.PointerEvent) => {
                const target = e.target as HTMLElement;

                if (
                    target.closest('input') ||
                    target.closest('textarea') ||
                    target.closest('[role="combobox"]') ||
                    target.closest('[data-no-drag]')
                ) {
                    return;
                }

                onPointerDown?.(e);
            },

            onScroll: (event: any) => isInfinite && fetchMoreOnBottomReached(event.target as HTMLDivElement),
        },

        onColumnOrderChange: onColumnOrderChange
            ? (updaterOrValue) => {
                  const newOrder =
                      typeof updaterOrValue === 'function'
                          ? updaterOrValue(finalTable.getState().columnOrder)
                          : updaterOrValue;

                  onColumnOrderChange(newOrder);
              }
            : undefined,
        enableRowNumbers: enableRowNumbers,
        displayColumnDefOptions,

        layoutMode: 'grid',
        enableTopToolbar: false,
        enableMultiRowSelection: enableMultiSelect,
        getRowProps: true,
        enableStickyHeader: config.tables?.[tableKey]?.header?.pinned ?? false,
        enablePagination: true,
        enableBottomToolbar: false,
        paginationDisplayMode: 'pages',
        onSelectedRowsChange,
        selectedRowIds,
        muiTableHeadProps: {
            className: styles.thead,
            sx: {
                display: 'table-header-group',
            },
        },
        muiTableBodyProps: {
            className: styles.tbody,
        },
        muiTablePaperProps: {
            className: styles.tableWrapper,
        },
        muiTableBodyCellProps: ({ cell, row, column }) =>
            buildBodyCellProps({
                cell,
                row,
                column,
                table: finalTable,
                config,
                tableKey,
                selectedColumnKey,
                selectedIds,
                hoveredRowId,
                filterDataState,
                isInfinite,
                hasTopSummary,
            }),

        muiTableHeadCellProps: ({ column }) =>
            buildHeadCellProps({
                column,
                table: finalTable,
                config,
                tableKey,
                selectedColumnKey,
            }),

        defaultColumn: {
            minSize: 80,
            maxSize: 400,
            size: 190,
        },
        localization: customLocalization,
        onColumnFiltersChange: onColumnFiltersChange,
        onSortingChange: onSortChange,
        onShowColumnFiltersChange: setShowColumnFilters,
        enableRowSelection: enableCheckbox ? (row) => !row.original?.isSummaryRow : false,
        enableRowPinning: true,
        rowPinningDisplayMode: 'select-sticky',
        // @ts-ignore
        onRowSelectionChange: (updater) => {
            const current = idsToRowSel(selectedIds);
            const nextSel = typeof updater === 'function' ? updater(current) : updater;
            let nextIds = rowSelToIds(nextSel);

            if (!enableMultiSelect && nextIds.length > 1) {
                nextIds = [nextIds[nextIds.length - 1]];
            }
            applySelection(nextIds);
        },
        positionPagination: 'bottom',
        // @ts-ignore
        onColumnSizingChange: (columnSizing) => {
            const sizing =
                typeof columnSizing === 'function' ? columnSizing(finalTable.getState().columnSizing) : columnSizing;
            if (onColumnSizingChange) {
                onColumnSizingChange(sizing);
            } else {
                Object.entries(sizing).forEach(([key, val]: any) => {
                    updateConfig(tableKey, `columns.${key}.config.size`, {
                        width: val,
                        minWidth: 100,
                        maxWidth: 600,
                    });
                });
                setColumnSizing(sizing);
            }
        },
        onColumnVisibilityChange: setColumnVisibility,
        state: {
            columnVisibility: columnVisibility,
            columnFilters: filterDataState?.filter,
            // @ts-ignore
            columnSizing: columnSizing,
            columnOrder: effectiveColumnOrder ?? tableOrdering,
            rowSelection: idsToRowSel(selectedIds),
            pagination: {
                pageIndex: Math.floor(filterDataState.skip / filterDataState.take),
                pageSize: filterDataState.take,
            },
            sorting: filterDataState?.sort ?? [],
            isLoading: state === 'pending' || props.isLoading,
            showProgressBars: isInfinite && (state === 'pending' || props.isLoading),
            showSkeletons: !isInfinite && (state === 'pending' || props.isLoading),
            showAlertBanner: state === 'error',
            columnPinning: {
                left: pinnedLeftColumns,
            },
            showColumnFilters: showColumnFilters,
        },
        muiLinearProgressProps: {
            color: 'primary',
            sx: { height: 2 },
        },
        renderBottomToolbarCustom: () => <BottomToolbar isInfinite={isInfinite} isLoading={props.isLoading} />,
        muiTableBodyRowProps: ({ row }: any) =>
            buildRowProps<T>({
                row,
                rowId: row.id,
                config,
                tableKey,
                enableGrabScroll,
                handleRowClick,
                handleContextMenu:
                    enableContextMenu && rowContextMenu
                        ? (rowId, e) => {
                              e.preventDefault();

                              setCtxMenu(null);

                              requestAnimationFrame(() => {
                                  setCtxMenu({
                                      rowId,
                                      x: e.clientX,
                                      y: e.clientY,
                                  });
                              });
                          }
                        : undefined,
                onRowDoubleClick,
                setHoveredRowId,
                getRowProps,
            }),

        icons: {
            SortIcon: (props: any) => <ArrowDownIcon {...props} />,
        },
        getRowId: buildGetRowId(getRowId),
        ...props,
    });

    return (
        <>
            <MaterialReactTable table={finalTable} />
            {activeMenuColumn && (
                <CustomColumnMenu
                    column={finalTable.getColumn(activeMenuColumn.key)}
                    table={finalTable}
                    tableKey={tableKey}
                    position={activeMenuColumn.position}
                    onClose={() => setActiveMenuColumn(null)}
                />
            )}
            {ctxMenu && rowContextMenu && (
                <ContextMenu
                    key={ctxMenu.rowId}
                    open
                    context={ctxMenu.rowId}
                    anchorPoint={{ x: ctxMenu.x, y: ctxMenu.y }}
                    onClose={() => setCtxMenu(null)}
                    items={rowContextMenu.items.map((it) => ({
                        ...it,
                        onClick: () => {
                            it.onClick(ctxMenu.rowId);
                            setCtxMenu(null);
                        },
                    }))}
                />
            )}
        </>
    );
}

export { Table };
