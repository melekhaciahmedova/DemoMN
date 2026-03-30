import { useCallback } from 'react';
import { useSearchParams } from 'react-router';

import { FilterTypeEnum } from '@/ui/table/table-helpers';

export interface FilterItem {
    id: string;
    type: number;
    value: string;
}

export interface SortItem {
    SortBy: string;
    SortDirection: boolean;
}

export interface TableQueryPayload {
    pageNumber: number;
    pageSize: number;
    sortBy: string;
    desc: boolean;
    filters: Array<{
        column: string;
        navigation: string;
        navigationIsCollection: boolean;
        value: string;
        filterOperation: number;
    }>;
}

// URL-dən gələn string dəyərin əslində rəqəm olub olmadığını yoxlayır
const isNumericString = (val: any) => typeof val === 'string' && /^-?\d+(\.\d+)?$/.test(val);

// URL-dən gələn string dəyərin GUID olub olmadığını yoxlayır
const isGuid = (val: any) => typeof val === 'string' && /^[0-9a-fA-F-]{36}$/.test(val);

const getFilterType = (value: any) => {
    // bu adətən range filter deməkdir (məs: tarix və ya number interval)
    if (Array.isArray(value) && value.length === 2) {
        return FilterTypeEnum.RangeNumberOrDate;
    }

    // boolean filterlər üçün (true / false)
    if (typeof value === 'boolean') {
        return FilterTypeEnum.Equal;
    }

    // əgər artıq number tipindədirsə
    if (typeof value === 'number') {
        return FilterTypeEnum.Equal;
    }

    // URL-dən gələn number stringləri də Equal kimi işləməlidir
    if (isNumericString(value)) {
        return FilterTypeEnum.Equal;
    }

    // GUID filterlər adətən ID ilə axtarış olur
    if (isGuid(value)) {
        return FilterTypeEnum.Equal;
    }

    // sadə string text search deməkdir
    if (typeof value === 'string') {
        return FilterTypeEnum.Like;
    }

    // default olaraq Equal qaytarılır
    return FilterTypeEnum.Equal;
};

export const useTableRequestPayload = () => {
    const [searchParams] = useSearchParams();

    const getPayload = useCallback((): TableQueryPayload => {
        const filterDataFromUrl = searchParams.get('filterData');

        let initialPayload = { filter: [], skip: 0, take: 10, sort: [] };

        if (filterDataFromUrl) {
            try {
                const parsed = JSON.parse(filterDataFromUrl);

                initialPayload = {
                    filter: parsed.filter ?? [],
                    skip: (parsed.skip ?? 0) + 1,
                    take: parsed.take ?? 10,
                    sort: parsed.sort ?? [],
                };
            } catch (err) {
                console.warn('URL filterData parse error', err);
            }
        }

        const pageIndex = initialPayload.skip;
        const pageSize = initialPayload.take;

        const sorting = initialPayload.sort.length
            ? initialPayload.sort.map((s: any) => ({
                  SortBy: s.id,
                  SortDirection: s.desc,
              }))
            : [];

        const filters: FilterItem[] = initialPayload.filter.map((f: any) => ({
            id: f.id,
            type: f.type ?? getFilterType(f.value),
            value: f.value,
        }));

        const payload: TableQueryPayload = {
            pageNumber: pageIndex == 0 ? 1 : pageIndex,
            pageSize: pageSize,

            sortBy: sorting[0]?.SortBy || null,

            desc: sorting[0]?.SortDirection ?? true,

            filters: filters.map((f) => ({
                column: f.id,
                navigation: '',
                navigationIsCollection: false,
                value: f.value,
                filterOperation: f.type ?? getFilterType(f.value),
            })),
        };

        return payload;
    }, [searchParams]);

    return { getPayload };
};
