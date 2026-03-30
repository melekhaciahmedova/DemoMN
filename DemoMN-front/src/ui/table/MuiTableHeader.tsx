import { MoreVerticalIcon } from '@/shared/icons';
import { toCssColor } from '@/shared/utils/color.utils';

import { EllipsisWithTooltip } from '../ellipsisWithTooltip';
import { FilterIcon, FilterSolidIcon } from './icons';
import styles from './table.module.css';

const MuiTableHeader = ({
    col,
    isSelected,
    headerTextStyle,
    headerConfig,
    isConfigCollapsed,
    setSelectedColumnKey,
    enableColumnActionsCustom,
    setActiveMenuColumn,
    enableColumnOrdering,
    enableColumnResizing,
    enableColumnFilter,
    isFilterActive,
    setShowColumnFilters,
}: any) => {
    const colSize = typeof col.getSize === 'function' ? col.getSize() : col.size || 150;
    return (
        <div
            style={{
                display: 'flex',
                alignItems: 'center',
                width: '100%',
                color: isSelected ? 'var(--background-brand)' : toCssColor(headerTextStyle.color),
                cursor: 'pointer',
                height: headerConfig?.cell?.padding ? `${headerConfig?.cell?.padding}px` : '100%',
                lineHeight: headerConfig?.cell?.padding ? `${headerConfig?.cell?.padding}px` : 'normal',
            }}
            onClick={(e) => {
                e.stopPropagation();
                if (!isConfigCollapsed) {
                    setSelectedColumnKey((prev: any) => (prev === col.accessorKey ? null : col.accessorKey));
                }
            }}
        >
            <div
                style={{
                    flex: 1,
                    minWidth: 0,
                    display: 'flex',
                    alignItems: 'center',
                    maxWidth: colSize,
                }}
            >
                <div
                    style={{
                        width: '100%',
                        fontSize: headerTextStyle.fontSize,
                        fontStyle: headerTextStyle.italic ? 'italic' : undefined,
                        fontWeight: headerTextStyle.bold ? 'bold' : undefined,
                        textAlign: headerTextStyle.alignment,
                    }}
                >
                    <EllipsisWithTooltip value={col.header} />
                </div>
            </div>

            <div
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6,
                    flexShrink: 0,
                }}
            >
                {enableColumnActionsCustom && (
                    <button
                        className={styles.customMenuToggleBtn}
                        onClick={(e: any) => {
                            e.stopPropagation();
                            const rect = e.currentTarget.getBoundingClientRect();

                            setActiveMenuColumn({
                                key: col.accessorKey,
                                position: {
                                    top: rect.bottom + window.scrollY,
                                    left: rect.left + window.scrollX,
                                },
                            });
                        }}
                    >
                        <MoreVerticalIcon width={22} height={22} />
                    </button>
                )}

                {!enableColumnOrdering &&
                    !enableColumnResizing &&
                    enableColumnFilter &&
                    (isFilterActive ? (
                        <FilterSolidIcon
                            className={styles.filterToggleGlobal}
                            width={16}
                            height={16}
                            onClick={(e) => {
                                e.stopPropagation();
                                setShowColumnFilters?.((prev: any) => !prev);
                            }}
                        />
                    ) : (
                        <FilterIcon
                            className={styles.filterToggleGlobal}
                            width={16}
                            height={16}
                            onClick={(e) => {
                                e.stopPropagation();
                                setShowColumnFilters?.((prev: any) => !prev);
                            }}
                        />
                    ))}
            </div>
        </div>
    );
};

export default MuiTableHeader;
