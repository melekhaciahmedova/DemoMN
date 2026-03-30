import { MRT_Row, MRT_RowData } from 'material-react-table';

import { S_Checkbox } from '@/ui';

interface CheckboxCellProps<T extends MRT_RowData> {
    row: MRT_Row<T>;
    onToggle: (checked: boolean) => void;
}

export function CheckboxCell<T extends MRT_RowData>({ row, onToggle }: CheckboxCellProps<T>) {
    if ((row.original as any)?.isSummaryRow || !row.getCanSelect?.()) {
        return <div style={{ width: 24, height: 24 }} />;
    }

    const checked = row.getIsSelected();

    return (
        <div data-mrt-row-select onClick={(e) => e.stopPropagation()}>
            <S_Checkbox
                label=""
                color="primary"
                size="16"
                checked={checked}
                onCheckedChange={({ checked }) => {
                    onToggle(!!checked);
                }}
            />
        </div>
    );
}
