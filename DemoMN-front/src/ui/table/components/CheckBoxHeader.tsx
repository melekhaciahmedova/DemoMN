import { S_Checkbox } from '@/ui';

interface CheckboxHeaderProps {
    selectedIds: string[];
    allRowsCount: number;
    onToggleAll: (checked: boolean) => void;
}

export function CheckboxHeader({ selectedIds, allRowsCount, onToggleAll }: CheckboxHeaderProps) {
    const allSelected = selectedIds.length === allRowsCount && !!selectedIds.length;

    return (
        <div data-mrt-row-select onClick={(e) => e.stopPropagation()} style={{ width: '100%', height: '100%' }}>
            <S_Checkbox
                label=""
                color="primary"
                size="16"
                checked={!!selectedIds.length}
                indeterminate={!allSelected}
                onCheckedChange={({ checked }) => {
                    onToggleAll(!!checked);
                }}
            />
        </div>
    );
}
