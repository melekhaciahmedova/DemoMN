import { CheckboxHeader } from './CheckBoxHeader';
import { CheckboxCell } from './CheckboxCell';

interface BuildDisplayColumnDefOptionsParams {
    selectedIds: string[];
    table: any;
}

export function buildDisplayColumnDefOptions({ selectedIds, table }: BuildDisplayColumnDefOptionsParams) {
    return {
        'mrt-row-numbers': { enableColumnOrdering: false },
        'mrt-row-select': {
            size: 36,
            enableColumnOrdering: false,
            enableResizing: false,

            Header: ({ table: tbl }: any) => (
                <CheckboxHeader
                    selectedIds={selectedIds}
                    allRowsCount={tbl.getPreFilteredRowModel().rows.length}
                    onToggleAll={(checked) => {
                        tbl.toggleAllRowsSelected(checked);
                    }}
                />
            ),

            Cell: ({ row }: any) => (
                <CheckboxCell
                    row={row}
                    onToggle={(checked) => {
                        row.toggleSelected(checked);
                    }}
                />
            ),
        },
    };
}
