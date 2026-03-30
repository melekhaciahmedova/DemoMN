import { collectFrozenColumns } from '../table-helpers';

export function getPinnedLeftColumns(enableCheckbox: boolean | undefined, tableConfig: any): string[] {
    return ['mrt-row-select', 'mrt-row-numbers', ...collectFrozenColumns(tableConfig?.columns || {})];
}
