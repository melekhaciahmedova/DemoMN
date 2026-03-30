import styles from '../table.module.css';
import { buildHeaderStyle } from '../utils/styleUtils';

interface BuildHeadCellPropsParams {
    column: any;
    table: any;
    config: any;
    tableKey: string;
    selectedColumnKey: string | null;
}

export function buildHeadCellProps({ column, table, config, tableKey, selectedColumnKey }: BuildHeadCellPropsParams) {
    const isPinned =
        column.id === 'mrt-row-numbers' || column.id === 'mrt-row-select' || column.getIsPinned?.() === 'left';

    const index = table.getAllLeafColumns().findIndex((c: any) => c.id === column.id);
    const headerConfig = config?.tables?.[tableKey]?.header || {};
    const styleConfig = config.tables?.[tableKey]?.columns?.[column.id]?.config?.style || {};
    const isSelected = selectedColumnKey === column.id;

    const columnStyle = config.tables?.[tableKey]?.columns?.[column.id]?.config?.style;
    const textStyle = columnStyle || headerConfig.text || {};

    const headerStyleObj = buildHeaderStyle(headerConfig, textStyle, styleConfig, isSelected, selectedColumnKey);

    return {
        className: styles.tableHeadCell,
        title: '',
        sx: {
            '& .MuiTableSortLabel-icon': {
                display: 'none',
            },
            '& [data-testid="FilterAltIcon"]': {
                display: 'none',
            },
            ...(index === 0 && {
                paddingBottom: '12px',
            }),
            ...(index === 1 && {
                paddingBottom: '12px',
            }),
            ...(isPinned && {
                position: 'sticky',
                left: column.getStart('left'),
                top: 0,
                zIndex: 111,
            }),
            zIndex: isPinned ? 101 : 100,
            ...headerStyleObj,
        },
    };
}
