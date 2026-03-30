import { useEffect, useState } from 'react';

import { MRT_RowData } from 'material-react-table';

import { CustomMRTColumn } from '../types';

interface UseTableInitializationProps<T extends MRT_RowData> {
    columns: CustomMRTColumn<T>[];
    isConfigCollapsed: boolean;
    initializeVisibility: (columns: any[]) => void;
    initializeOrdering: (columns: any[]) => void;
    setSelectedColumnKey: (key: string | null) => void;
    setShowColumnFilters: (show: boolean) => void;
}

export function useTableInitialization<T extends MRT_RowData>({
    columns,
    isConfigCollapsed,
    initializeVisibility,
    initializeOrdering,
    setSelectedColumnKey,
    setShowColumnFilters,
}: UseTableInitializationProps<T>) {
    const [onMount, setOnMount] = useState(false);

    useEffect(() => {
        if (isConfigCollapsed) {
            setSelectedColumnKey(null);
            setShowColumnFilters(false);
        }
    }, [isConfigCollapsed, setSelectedColumnKey, setShowColumnFilters]);

    useEffect(() => {
        initializeVisibility(columns);
        const timeout = setTimeout(() => {
            setOnMount(true);
            initializeOrdering(columns);
        });
        return () => {
            clearTimeout(timeout);
        };
    }, []);

    return { onMount };
}
