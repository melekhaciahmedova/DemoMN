import DateIntervalFilter from '@/shared/filter/filters/DateIntervalFilter';
import NumberIntervalFilter from '@/shared/filter/filters/NumberIntervalFilter';
import { FilterKey } from '@/shared/filter/utils/filterTypeEnum';

import { S_Input } from '@/ui';

const FilterKeyMap: Record<string, FilterKey> = {
    text: FilterKey.Text,
    number: FilterKey.Number,
    'number-interval': FilterKey.NumberInterval,
    select: FilterKey.Select,
    'multi-select': FilterKey.MultiSelect,
    date: FilterKey.Date,
    'date-interval': FilterKey.DateInterval,
};

export const renderFilter = (filter: any, tableKey: string, filterDataState: any, onColumnFiltersChange: any) => {
    const handleUpdateFilter = (key: string, value: any) => {
        const isValueEmpty =
            value === '' ||
            value === null ||
            value === undefined ||
            (typeof value === 'object' && value.min === '' && value.max === '');

        const updatedFilters = [
            ...filterDataState?.filter?.filter((f: any) => f.id !== key),
            ...(!isValueEmpty ? [{ id: key, value }] : []),
        ];

        onColumnFiltersChange?.(updatedFilters);
    };

    const _onChange = (key: string, value: any) => handleUpdateFilter(key, value);

    let filterType: FilterKey | undefined = filter.type;

    if (typeof filterType === 'string') {
        filterType = FilterKeyMap[filterType];
    }

    switch (filterType) {
        case FilterKey.Text:
            return (
                <div style={{ width: '90%' }}>
                    <S_Input
                        key={filter.key || filter.column}
                        value={filter.value ?? ''}
                        placeholder={filter.placeholder || filter.column}
                        onChange={(e) => _onChange(filter.key, e.target.value)}
                        readOnly={filter.readOnly}
                        size="28"
                        style={{ width: '100%' }}
                    />
                </div>
            );
        case FilterKey.NumberInterval:
            return (
                <NumberIntervalFilter
                    key={filter.key || filter.column}
                    value={
                        typeof filter.value === 'object' && filter.value !== null
                            ? filter.value
                            : typeof filter.value === 'number'
                              ? { min: filter.value, max: filter.value }
                              : { min: '', max: '' }
                    }
                    onChange={(val) => _onChange(filter.key, val)}
                    readOnly={filter.readOnly}
                    inline
                    placeholder={filter.placeholder || filter.column}
                />
            );
        // case FilterKey.Select: {
        //     if (filter.endpoint) {
        //         return (
        //             <div style={{ width: '90%' }}>
        //                 <CatalogFilter
        //                     key={filter.key}
        //                     filter={filter}
        //                     onChange={_onChange}
        //                     tableId={tableKey}
        //                     isFromTable={filter.isFromTable}
        //                 />
        //             </div>
        //         );
        //     }

        //     const items = (filter.options || []).map((opt: any) => ({
        //         value: opt.value,
        //         label: opt.label,
        //         disabled: !!opt.disabled,
        //     }));

        //     const selectedObj =
        //         filter.value != null && filter.value !== ''
        //             ? (items.find((i: any) => String(i.value) === String(filter.value)) ?? null)
        //             : null;

        //     return (
        //         <div style={{ width: '90%' }}>
        //             <Catalog
        //                 key={filter.key}
        //                 items={items}
        //                 getLabel={(i: any) => i?.label}
        //                 getRowId={(i: any) => String(i?.value)}
        //                 value={selectedObj ? [selectedObj] : []}
        //                 onChange={(sel) => {
        //                     const picked = Array.isArray(sel) ? sel[0] : sel;
        //                     const newVal = picked ? (picked as any).value : '';
        //                     _onChange(filter.key, newVal);
        //                 }}
        //                 multiple={false}
        //                 enableModal={false}
        //                 sizePreset="md-lg"
        //                 totalItemCount={items.length}
        //                 isLoading={false}
        //                 showMoreColumns={filter.showMoreColumns || []}
        //             />
        //         </div>
        //     );
        // }

        case FilterKey.DateInterval:
            return (
                <div style={{ width: '90%' }}>
                    <DateIntervalFilter
                        key={filter.key}
                        inline
                        value={filter.value}
                        onChange={(val) => _onChange(filter.key, val)}
                        singlePlaceholder={filter.placeholder}
                        rangePlaceholders={'Aralıq seçin'}
                        errorMsg={false}
                        placement={'leftStart'}
                        oneTap={true}
                    />
                </div>
            );
        default:
            return null;
    }
};
