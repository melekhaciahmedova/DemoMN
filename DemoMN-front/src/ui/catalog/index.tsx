import React, { useCallback, useEffect, useMemo, useState } from 'react';

import { MRT_RowData } from 'material-react-table';
import { C } from 'node_modules/react-router/dist/development/index-react-server-client-rcoGPJhU.mjs';

import { useTableRequestPayload } from '@/shared/hooks/useTableRequestPayload';

import CatalogViewAllDialog from './CatalogViewAllDialog';
import { CatalogSelect, CatalogSelectProps } from './select';

type Sizes = { maxWidth: number; height: number };

export const PRESET_SIZES: Record<string, Sizes> = {
    'md-lg': { maxWidth: 900, height: 700 },
    lg: { maxWidth: 960, height: 600 },
    xl: { maxWidth: 1200, height: 720 },
    xxl: { maxWidth: 1400, height: 800 },
} as const;

export type PresetSize = keyof typeof PRESET_SIZES;

type SelectPassThroughProps<T> = Partial<
    Omit<
        CatalogSelectProps<T>,
        'items' | 'getKey' | 'getLabel' | 'multiple' | 'selected' | 'onChange' | 'onViewAll' | 'showMore'
    >
>;

type CatalogColumn = { accessorKey: string; header: string };

export type RemoteCatalogConfig<T extends MRT_RowData> = {
    columns: CatalogColumn[];

    fetcher: (payload: any, fieldList: string) => Promise<any>;

    mapItems: (response: any) => T[];

    mapTotalCount?: (response: any) => number | undefined;

    enabled?: boolean;

    deps?: any[];

    totalDBRowCount?: any;
    fetchMoreData?: () => void;
    totalFetched?: any;
    isInfinite?: any;

    pageSize?: number;
    pageNumberKey?: string;
    pageSizeKey?: string;

    payload?: any;
};

export interface CatalogProps<T extends MRT_RowData> {
    items?: T[];
    getLabel?: (item: T) => string;
    getRowId?: (item: T) => string;
    value: T[];
    onChange?: (selected: T | T[] | null) => void;
    multiple?: boolean;
    enableModal?: boolean;
    sizePreset?: PresetSize;
    showMoreColumns?: any;
    totalItemCount?: number;
    onRefetch?: () => void;
    onClickNew?: () => void;
    isLoading?: boolean;
    label?: string;
    title?: string;
    selectProps?: SelectPassThroughProps<T>;
    searchItems?: boolean;
    clearable?: boolean;
    totalDBRowCount?: any;
    fetchMoreData?: () => void;
    labelColSpan?: number;
    inputColSpan?: number;
    rowSpan?: number;
    hasLabel?: boolean;
    row?: number;
    col?: number;
    labelGap?: number;
    defaultValue?: T | T[] | null;
    description?: string;
    totalFetched?: any;
    isInfinite?: any;
    icons?: Array<{
        node: React.ReactNode;
        position: 'left' | 'right';
        onClick?: () => void;
        style?: 'outline' | 'inline';
    }>;
    labelPosition?: 'top' | 'left';
    remote?: RemoteCatalogConfig<T>;
    selectedId?: string;
    getPayload?: any;
}

export default function Catalog<T extends MRT_RowData>(props: CatalogProps<T>) {
    const {
        items,
        getLabel,
        getRowId,
        value,
        onChange,
        multiple = false,
        enableModal = true,
        sizePreset = 'md-lg',
        showMoreColumns,
        totalItemCount,
        onRefetch,
        onClickNew,
        isLoading,
        label,
        title,
        selectProps,
        searchItems,
        clearable = true,
        totalDBRowCount,
        fetchMoreData,
        totalFetched,
        isInfinite,
        labelPosition,
        hasLabel,
        icons,
        labelColSpan,
        inputColSpan,
        rowSpan,
        labelGap,
        row,
        defaultValue,
        description,
        col,
        remote,
    } = props;

    const [open, setOpen] = useState(false);

    const [remoteItems, setRemoteItems] = useState<T[]>([]);
    const [remoteLoading, setRemoteLoading] = useState(false);
    const [remoteTotalCount, setRemoteTotalCount] = useState<number | undefined>(undefined);
    const [pageNumber, setPageNumber] = useState(0);
    const [hasMore, setHasMore] = useState(true);

    const remoteFieldList = useMemo(() => {
        if (!remote?.columns?.length) return '';
        return remote.columns.map((c) => c.accessorKey).join(',');
    }, [remote?.columns]);

    const { getPayload } = useTableRequestPayload();

    const loadRemote = useCallback(
        async (reset = false) => {
            // if (!remote || remoteLoading) return;
            try {
                setRemoteLoading(true);

                const currentPage = reset ? 1 : pageNumber;

                const payloaddd = {
                    filters: remote.payload.filters,
                    pageNumber: currentPage ?? remote?.payload.pageNumber ?? 1,
                    pageSize: remote?.pageSize ?? remote?.payload.pageSize ?? 10,
                    sortBy: remote.payload.sortBy,
                    desc: remote.payload.desc,
                };

                const response = await remote.fetcher(payloaddd, remoteFieldList);
                const mapped = remote.mapItems(response) ?? [];

                setRemoteItems((prev) => (reset ? mapped : [...prev, ...mapped]));

                const total = remote.mapTotalCount?.(response);
                if (typeof total === 'number') {
                    setRemoteTotalCount(total);

                    const fetchedCount = (reset ? 0 : remoteItems.length) + mapped.length;

                    setHasMore(fetchedCount < total);
                }

                setPageNumber((p) => (reset ? 1 : p + 1));
            } catch (e) {
                console.error('Catalog load error:', e);
            } finally {
                setRemoteLoading(false);
            }
        },
        [remote, pageNumber, remoteFieldList, remoteLoading, remoteItems.length]
    );

    useEffect(() => {
        // if (!remote || remote.enabled === false) return;

        setPageNumber(0);
        setHasMore(true);
        loadRemote(true);
    }, [remote?.enabled]);

    const effectiveItems = remote ? remoteItems : items;
    const effectiveLoading = remote ? remoteLoading : isLoading;

    const selectedSingle = useMemo(() => {
        if (multiple) return null;

        const v = value?.[0];
        if (v) return v;

        if (!props.selectedId) return null;

        return (
            (effectiveItems ?? []).find((x: any) => {
                const id = getRowId?.(x) ?? x?.id;
                return id === props.selectedId;
            }) ?? null
        );
    }, [multiple, value, effectiveItems, getRowId, props.selectedId]);

    const handleSelect = (newValue: T | T[] | null) => onChange?.(newValue);
    const paperStyle = PRESET_SIZES[sizePreset];

    const {
        placeholder: placeholderFromParent,
        state: stateFromParent,
        ...restSelectProps
    } = (selectProps ?? {}) as SelectPassThroughProps<T>;

    const computedState: NonNullable<CatalogSelectProps<T>['state']> = stateFromParent ?? 'default';

    const placeholder = placeholderFromParent ?? title ?? 'Seçin';
    const gridStyle: React.CSSProperties = {
        gridColumn: `${col} / span ${labelColSpan! + inputColSpan!}`,
        gridRow: `${row} / span ${rowSpan}`,
        gap: labelGap,
    };
    return (
        <div style={{ display: 'flex', flexDirection: 'column', width: '100%', ...gridStyle }}>
            <CatalogSelect
                items={effectiveItems || []}
                getKey={(p) => getRowId?.(p) ?? ''}
                getLabel={(p) => getLabel?.(p) ?? ''}
                multiple={multiple}
                selected={multiple ? value : selectedSingle}
                onChange={handleSelect}
                placeholder={placeholder}
                state={computedState}
                onViewAll={() => setOpen(true)}
                showMore={enableModal}
                label={label}
                labelGap={labelGap}
                rowSpan={rowSpan}
                col={col}
                hasLabel={hasLabel}
                row={row}
                labelColSpan={labelColSpan}
                inputColSpan={inputColSpan}
                searchItems={searchItems}
                defaultValue={defaultValue}
                description={description}
                clearable={clearable}
                labelPosition={labelPosition}
                icons={icons}
                size="32"
                onScrollEnd={() => {
                    if (remote && hasMore) loadRemote();
                }}
                isLoading={remoteLoading}
                hasMore={hasMore}
                {...restSelectProps}
            />

            {enableModal && (
                <CatalogViewAllDialog
                    open={open}
                    setOpen={setOpen}
                    items={effectiveItems || []}
                    getRowId={getRowId!}
                    value={value}
                    multiple={multiple}
                    handleSelect={handleSelect}
                    paperStyle={paperStyle}
                    sizePreset={sizePreset}
                    showMoreColumns={showMoreColumns}
                    totalItemCount={totalItemCount ?? remoteTotalCount}
                    onRefetch={() => {
                        onRefetch?.();
                        if (remote) loadRemote();
                    }}
                    onClickNew={onClickNew}
                    isLoading={effectiveLoading}
                    totalDBRowCount={totalDBRowCount ?? remote?.totalDBRowCount}
                    fetchMoreData={fetchMoreData ?? remote?.fetchMoreData}
                    totalFetched={totalFetched ?? remote?.totalFetched}
                    isInfinite={isInfinite ?? remote?.isInfinite}
                />
            )}
        </div>
    );
}
