import React, { forwardRef, useCallback, useEffect, useState } from 'react';

import styles from '@/app/main.module.css';
import { MRT_ColumnDef } from 'material-react-table';

import { relatedDepartmentService } from '@/modules/departament/services/RelatedDepartment.service';
import { TabRef } from '@/modules/departament/types/tab-ref';

import { useTableRequestPayload } from '@/shared/hooks/useTableRequestPayload';
import { ArrowDownIcon, ExcelIcon } from '@/shared/icons';

import { S_Button } from '@/ui';
import { LazyTable } from '@/ui/table/lazy-table';
import { TableProvider } from '@/ui/table/table-context';

type SubordinateItem = {
    Id: string;
    Number: number;
    Name: string;
    Voen: string;
    Code: string;
    Note: string;
};

type Props = {
    values?: any[];
    onChange?: (val: any[]) => void;
    errors?: any;
};

const SubordinateContent = forwardRef<TabRef, Props>(({ onChange }, ref) => {
    const [data, setData] = useState<{ items: SubordinateItem[]; totalCount: number }>({
        items: [],
        totalCount: 0,
    });

    const [loading, setLoading] = useState(true);

    const columns: MRT_ColumnDef<SubordinateItem>[] = [
        { accessorKey: 'Name', header: 'Tabeli müəssisenin adı', size: 280 },
        { accessorKey: 'Voen', header: 'VÖEN', size: 200 },
        { accessorKey: 'Code', header: 'Kodu', size: 200 },
        { accessorKey: 'Note', header: 'Şərh', size: 200 },
    ];

    const { getPayload } = useTableRequestPayload();

    const loadData = useCallback(async () => {
        try {
            setLoading(true);
            const payload = getPayload();

            const fieldList = columns
                .filter((col) => col.accessorKey)
                .map((col) => col.accessorKey)
                .join(',');

            const response = await relatedDepartmentService.get(payload, fieldList);
            setData(response?.data ?? { items: [], totalCount: 0 });
        } catch (err) {
            console.error('Yükləmə xətası:', err);
        } finally {
            setLoading(false);
        }
    }, [getPayload]);

    useEffect(() => {
        loadData();
    }, [loadData]);

    const handleAdd = () => {
        const newRow: SubordinateItem = {
            Id: crypto.randomUUID(),
            Number: data.items.length + 1,
            Name: '',
            Voen: '',
            Code: '',
            Note: '',
        };

        const newItems = [...data.items, newRow];
        setData((prev) => ({ ...prev, items: newItems }));

        onChange?.(
            newItems.map((r) => ({
                id: r.Id,
                relatedName: r.Name,
                voen: r.Voen,
                code: r.Code,
                comment: r.Note,
            }))
        );
    };

    return (
        <div className={styles.root}>
            <div className={styles.toolbar}>
                <S_Button variant="primary" onClick={handleAdd}>
                    Əlavə etmək
                </S_Button>
                <S_Button variant="primary" color="secondary">
                    Seç
                </S_Button>
                <S_Button variant="primary" color="secondary">
                    <ArrowDownIcon width={16} height={16} />
                </S_Button>
                <S_Button variant="primary" color="secondary">
                    <ArrowDownIcon width={16} height={16} />
                </S_Button>
                <S_Button variant="primary" color="secondary">
                    <ExcelIcon width={16} height={16} />
                    Excel-ə endir
                </S_Button>
            </div>

            <div className={styles.tableScrollWrapper}>
                <LazyTable
                    columns={columns}
                    data={data.items}
                    tableKey="reports"
                    enableColumnResizing={false}
                    enableMultiSelect={false}
                    enableColumnOrdering={false}
                    getRowId={(r: any) => r.Id}
                />
            </div>
        </div>
    );
});

const SubordinateTab = forwardRef<TabRef, Props>((props, ref) => (
    <TableProvider tableKey="reports">
        <SubordinateContent ref={ref} {...props} />
    </TableProvider>
));

export default SubordinateTab;
