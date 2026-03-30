interface BuildRowPropsParams<T> {
    row: any;
    rowId: string;
    config: any;
    tableKey: string;
    enableGrabScroll: boolean;
    handleRowClick: (id: string) => void;

    handleContextMenu?: (rowId: string, e: React.MouseEvent) => void; // 👈 NEW

    onRowDoubleClick?: (row: T) => void;
    setHoveredRowId: (id: string | null) => void;
    getRowProps?: (row: any) => React.HTMLAttributes<HTMLTableRowElement>;
}

export function buildRowProps<T>({
    row,
    rowId,
    config,
    tableKey,
    enableGrabScroll,
    handleRowClick,
    handleContextMenu,
    onRowDoubleClick,
    setHoveredRowId,
    getRowProps,
}: BuildRowPropsParams<T>) {
    const rowConfig = config.tables?.[tableKey]?.row || {};
    const rowHeight = rowConfig?.cell?.padding;

    const externalProps = getRowProps?.(row) ?? {};

    const defaultOnClick = (e: React.MouseEvent<HTMLTableRowElement>) => {
        const target = e.target as HTMLElement;

        if (target.closest('input[type="checkbox"]') || target.closest('[data-mrt-row-select]')) return;

        if (row.original?.isSummaryRow) return;

        handleRowClick(rowId);
    };

    const finalOnClick = externalProps.onClick ?? defaultOnClick;

    const defaultProps: React.HTMLAttributes<HTMLTableRowElement> = {
        onClick: finalOnClick,

        onDoubleClick: () => {
            onRowDoubleClick?.(row.original);
        },

        onContextMenu: handleContextMenu
            ? (e) => {
                  if (row.original?.isSummaryRow) return;
                  e.preventDefault();
                  handleRowClick(rowId);
                  handleContextMenu(rowId, e);
              }
            : undefined,

        onMouseEnter: () => setHoveredRowId(rowId),
        onMouseLeave: () => setHoveredRowId(null),

        style: {
            cursor: enableGrabScroll ? 'grab' : 'pointer',
            height: rowHeight ? `${rowHeight}px` : '45px',
        },
    };

    return {
        ...defaultProps,
        ...externalProps,
        style: {
            ...defaultProps.style,
            ...externalProps.style,
        },
    };
}
