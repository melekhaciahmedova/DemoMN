import { toCssColor } from '@/shared/utils/color.utils';

export function getRowBackgroundColor(
    isRowSelected: boolean,
    isHovered: boolean,
    rowIndex: number,
    stripeStyle: string,
    mergedCellBg: string,
    styleConfigBg?: string
): string {
    const selectedBg = 'var(--background-selected)';
    const baseColor = toCssColor(mergedCellBg) ?? '#ffffff';
    const altColor = 'var(--background-secondary, #F3F3F3)';

    if (isRowSelected) return selectedBg;
    if (isHovered) return 'var(--background-selected)';
    if (styleConfigBg) return styleConfigBg;
    if (stripeStyle === 'striped') return rowIndex % 2 === 1 ? baseColor : altColor;

    return baseColor;
}

export function buildCellStyle(
    backgroundColor: string,
    styleConfig: any,
    mergedText: any,
    rowCfg: any,
    mergedBorder: any,
    isColSelected: boolean,
    selectedColumnKey: string | null,
    isRowSelected: boolean,
    isFirst: boolean,
    isLast: boolean
): React.CSSProperties {
    return {
        backgroundColor,
        color: toCssColor(styleConfig.color) ?? toCssColor(mergedText.color) ?? '#000',
        fontSize: styleConfig.fontSize ?? mergedText.fontSize,
        fontStyle: (styleConfig.italic ?? rowCfg?.text?.italic) ? 'italic' : undefined,
        fontWeight: (styleConfig.bold ?? rowCfg?.text?.bold) ? 'bold' : undefined,
        textAlign: styleConfig.alignment ?? mergedText.alignment ?? 'left',
        borderBottomStyle: mergedBorder.style || 'solid',
        borderBottomColor: toCssColor(mergedBorder.color) || 'transparent',
        borderBottomWidth: mergedBorder.thickness ? `${mergedBorder.thickness}px` : '1px',
        transform: isColSelected ? 'scale(1.05)' : 'scale(1)',
        opacity: selectedColumnKey ? (isColSelected ? 1 : 0.5) : 1,
        transition: 'all 0.2s ease-in-out',
        justifyContent: styleConfig.alignment,
        whiteSpace: 'nowrap',
        overflow: 'hidden',
        textOverflow: 'ellipsis',

        ...(isRowSelected && {
            borderLeftColor: 'var(--background-selected)',
            ...(isFirst && { borderLeft: '2px solid "var(--background-selected)"' }),
            ...(isLast && { borderRight: '2px solid "var(--background-selected)"' }),
        }),
    };
}

export function buildHeaderStyle(
    headerConfig: any,
    textStyle: any,
    styleConfig: any,
    isSelected: boolean,
    selectedColumnKey: string | null
) {
    return {
        backgroundColor: toCssColor(headerConfig?.cell?.backgroundColor),
        transform: isSelected ? 'scale(1.05)' : 'scale(1)',
        opacity: selectedColumnKey ? (isSelected ? 1 : 0.5) : 1,
        transition: 'all 0.2s ease-in-out',
        justifyContent: textStyle?.alignment,
        borderBottom: `${headerConfig?.border?.thickness ?? 1}px ${headerConfig?.border?.style} ${headerConfig?.border?.color ?? 'transparent'}`,
        color: textStyle?.color,
        fontSize: styleConfig?.fontSize,
        position: 'relative' as const,
        whiteSpace: 'nowrap' as const,
        overflow: 'hidden' as const,
        textOverflow: 'ellipsis' as const,
    };
}
