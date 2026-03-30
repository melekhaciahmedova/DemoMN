import { useMemo } from 'react';

interface UseColumnOrderProps {
    enableCheckbox?: boolean;
    columnOrderState?: string[];
    configOrderObj: Record<string, number>;
}

export function useColumnOrder({ enableCheckbox, columnOrderState, configOrderObj }: UseColumnOrderProps) {
    const configColumnOrder = useMemo(() => {
        return Object.keys(configOrderObj).sort((a, b) => configOrderObj[a] - configOrderObj[b]);
    }, [configOrderObj]);

    const fullColumnOrder = useMemo(() => {
        return [
            'mrt-row-numbers',
            ...(enableCheckbox ? ['mrt-row-select'] : []),
            ...(columnOrderState?.length
                ? columnOrderState.filter((col) => col !== 'mrt-row-numbers' && col !== 'mrt-row-select')
                : configColumnOrder.filter((col) => col !== 'mrt-row-numbers' && col !== 'mrt-row-select')),
        ];
    }, [enableCheckbox, columnOrderState, configColumnOrder]);

    const effectiveColumnOrder = fullColumnOrder.length ? fullColumnOrder : undefined;

    return { effectiveColumnOrder };
}
