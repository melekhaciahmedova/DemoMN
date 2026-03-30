import { MRT_RowData } from 'material-react-table';

import MuiTableHeader from '../MuiTableHeader';
import { renderFilter } from '../render-filter';
import { CustomMRTColumn } from '../types';

interface BuildColumnsWithFilterParams<T extends MRT_RowData> {
    columns: CustomMRTColumn<T>[];
    config: any;
    tableKey: string;
    selectedColumnKey: string | null;
    filterDataState: any;
    onColumnFiltersChange: any;
    isConfigCollapsed: boolean;
    setSelectedColumnKey: (key: string | null) => void;
    enableColumnActionsCustom: boolean;
    setActiveMenuColumn: (column: any) => void;
    enableColumnOrdering: boolean;
    enableColumnResizing: boolean;
    enableColumnFilter: boolean;
    setShowColumnFilters: (show: boolean) => void;
}

export function buildColumnsWithFilter<T extends MRT_RowData>({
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
}: BuildColumnsWithFilterParams<T>): any[] {
    const headerConfig = config?.tables?.[tableKey]?.header || {};

    return columns?.map((col) => {
        if (col.accessorKey === 'actions') {
            return {
                ...col,
                header: (
                    <div
                        style={{
                            textAlign: 'center',
                            width: '100%',
                            height: headerConfig?.cell?.padding ? `${headerConfig?.cell?.padding}px` : '30px',
                            lineHeight: headerConfig?.cell?.padding ? `${headerConfig?.cell?.padding}px` : '30px',
                        }}
                    >
                        {col.header}
                    </div>
                ),
            };
        }

        if (!col.accessorKey) return col;

        const customFilterType = col.filterVariant;
        const headerTextStyle = config?.tables?.[tableKey]?.header?.text || {};
        const isSelected = selectedColumnKey === col.accessorKey;
        const isFilterActive = filterDataState?.filter?.some(
            (f: any) => f.id === col.accessorKey && f.value !== '' && f.value !== null && f.value !== undefined
        );

        return {
            ...col,
            id: col.accessorKey,
            accessorKey: col.accessorKey,
            filterFn: 'custom',
            Filter: ({ column }: any) => {
                const existingFilter = filterDataState?.filter?.find((f: any) => f.id === column.id);
                const filter = {
                    key: column?.id,
                    column: column?.id,
                    label: column?.columnDef?.header,
                    value: existingFilter?.value ?? '',
                    type: customFilterType,
                    onChange: column?.setFilterValue,
                    options: column?.columnDef?.filterSelectOptions || [],
                    placeholder: col?.placeholder,
                    endpoint: col?.endpoint,
                    columns: col?.columns,
                    isFromTable: true,
                };

                return renderFilter(filter, tableKey, filterDataState, onColumnFiltersChange);
            },
            header: (
                <MuiTableHeader
                    col={col}
                    isSelected={isSelected}
                    headerTextStyle={headerTextStyle}
                    headerConfig={headerConfig}
                    isConfigCollapsed={isConfigCollapsed}
                    setSelectedColumnKey={setSelectedColumnKey}
                    enableColumnActionsCustom={enableColumnActionsCustom}
                    setActiveMenuColumn={setActiveMenuColumn}
                    enableColumnOrdering={enableColumnOrdering}
                    enableColumnResizing={enableColumnResizing}
                    enableColumnFilter={enableColumnFilter}
                    isFilterActive={isFilterActive}
                    setShowColumnFilters={setShowColumnFilters}
                />
            ),
            renderColumnActionsMenuItems: undefined,
        };
    });
}
