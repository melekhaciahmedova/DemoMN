import { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router';

import styles from '@/app/main.module.css';
import { MRT_ColumnDef } from 'material-react-table';

import { APP_URLS } from '@/services/config/url.config';

import { useTabStore } from '@/features/_settings/layout/header-tab/store/tabStore';

import ConfigPanel from '@/shared/config';
import FilterPanel from '@/shared/filter/FilterPanel';
import { FilterConfig } from '@/shared/filter/types';
import { generateFiltersFromColumns } from '@/shared/filter/utils/generateColumns';
import { useTableRequestPayload } from '@/shared/hooks/useTableRequestPayload';
import { TrashIcon } from '@/shared/icons';

import ActionPanel from '@/ui/action-panel';
import { useConfirm } from '@/ui/dialog/confirm';
import { HeaderPanel } from '@/ui/header-panel';
import { LazyTable } from '@/ui/table/lazy-table';
import { TableProvider } from '@/ui/table/table-context';
import Table_Footer from '@/ui/table/table-footer';
import { showToast } from '@/ui/toast/showToast';

import { departmentService } from '../../services/Department.service';

const View_Page = () => {
    const navigate = useNavigate();
    const confirm = useConfirm();

    const [data, setData] = useState<{ items: any[]; totalCount: number }>({ items: [], totalCount: 0 });
    const [loading, setLoading] = useState(true);

    enum ReportStatus {
        Compiled = 1,
        Seen = 2,
        Sent = 3,
    }

    const { addTab } = useTabStore();
    const [filters, setFilters] = useState<FilterConfig[]>([]);
    const [isFilterCollapsed, setIsFilterCollapsed] = useState(true);
    const [isConfigCollapsed, setIsConfigCollapsed] = useState(true);

    const handleToggleFilterPanel = () => {
        if (isFilterCollapsed) {
            setIsFilterCollapsed(false);
            setIsConfigCollapsed(true);
        } else {
            setIsFilterCollapsed(true);
        }
    };

    const handleToggleConfigPanel = () => {
        if (isConfigCollapsed) {
            setIsConfigCollapsed(false);
            setIsFilterCollapsed(true);
        } else {
            setIsConfigCollapsed(true);
        }
    };

    type Column = MRT_ColumnDef<any> & {
        endpoint?: string;
        showMoreColumns?: boolean;
    };

    const columns: Column[] = [
        {
            accessorKey: 'code',
            header: 'Kod',
            filterVariant: 'select',
            filterSelectOptions: [
                { label: 'Tərtib edildi', value: ReportStatus.Compiled },
                { label: 'Baxıldı', value: ReportStatus.Seen },
                { label: 'Göndərildi', value: ReportStatus.Sent },
            ],
            size: 160,
        },
        {
            accessorKey: 'shortname',
            header: 'Adı',
            filterVariant: 'date-interval',
            size: 240,
        },
        {
            accessorKey: 'number',
            header: 'Nömrə',
            filterVariant: 'text',
            size: 160,
        },
        {
            accessorKey: 'id',
            header: 'ID',
            filterVariant: 'text',
            size: 240,
        },
        {
            id: 'actions',
            header: '',
            accessorKey: 'actions',
            enableColumnFilter: false,
            enableSorting: false,
            maxSize: 40,
            Cell: ({ row }: any) => (
                <div
                    data-row-actions
                    onClick={(e) => {
                        e.stopPropagation();
                        handleDelete(row.original.id);
                    }}
                >
                    <TrashIcon color="#e74c3c" />
                </div>
            ),
        },
    ];

    useEffect(() => {
        const generatedFilters: FilterConfig[] = generateFiltersFromColumns(
            columns
                .filter((col) => col.accessorKey && col.header)
                .map((col) => ({
                    accessorKey: col.accessorKey,
                    header: col.header,
                    filterVariant: col.filterVariant,
                    filterSelectOptions: col.filterSelectOptions,
                    endpoint: col.endpoint,
                    columns: col.columns,
                    placeholder: col.header,
                    showMoreColumns: col.showMoreColumns,
                    column: col.accessorKey,
                    visible: true,
                }))
        );

        setFilters(generatedFilters);
    }, []);

    const { getPayload } = useTableRequestPayload();

    const loadData = useCallback(async () => {
        try {
            setLoading(true);
            const payload = getPayload();

            const fieldList = columns
                .filter((col) => col.accessorKey && col.accessorKey !== 'actions')
                .map((col) => col.accessorKey)
                .join(',');

            const response = await departmentService.get(payload, fieldList);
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

    const handleDelete = async (id: string | number) => {
        const isConfirmed = await confirm({
            title: 'Silinməni təsdiqləyin',
            message: 'Bu qeydi silmək istədiyinizə əminsiniz?',
            confirmText: 'Sil',
            cancelText: 'Ləğv et',
        });

        if (!isConfirmed) return;

        try {
            await departmentService.delete(id);
            showToast({ label: 'Uğurla silindi', type: 'success' });
            loadData();
        } catch (err) {
            console.error('Silinmə xətası:', err);
            showToast({ label: 'Silinmə zamanı xəta baş verdi', type: 'error' });
        }
    };

    const navigateToDetail = (id: string | number) => {
        const url = APP_URLS.departament.edit(id);

        addTab({
            id: `departament-${id}`,
            label: `Müəssisə ${id}`,
            path: url,
        });

        navigate(url);
    };

    return (
        <>
            <HeaderPanel label="Müəssisələr" />
            <ActionPanel
                rows={[
                    {
                        type: 'journal',
                        create: true,
                        copy: true,
                        refresh: true,
                        history: true,
                        files: true,
                        reports: true,
                        filter: true,
                        config: true,
                        onFilter: handleToggleFilterPanel,
                        onConfig: handleToggleConfigPanel,
                        onCreate: () => {
                            const url = '/departament/create';
                            const id = `create-${Date.now()}`;
                            navigate(url);
                            addTab({
                                id,
                                label: `Departament-Create`,
                                path: url,
                            });
                        },
                        onRefresh: loadData,
                    },
                ]}
            />

            <section className={styles.main}>
                <div
                    className={styles.tableArea}
                    style={{
                        marginRight: (isFilterCollapsed ? 0 : 280) + (isConfigCollapsed ? 0 : 280) + 'px',
                    }}
                >
                    <div className={styles.tableScrollWrapper}>
                        <LazyTable
                            columns={columns}
                            data={data.items}
                            enableColumnResizing={false}
                            enableMultiSelect={true}
                            enableColumnOrdering={false}
                            tableKey="reports"
                            enableCheckbox={true}
                            getRowId={(r: any) => String(r.id)}
                            getRowProps={(row: any) => ({
                                onClick: () => navigateToDetail(row.id),
                            })}
                        />
                    </div>
                    <Table_Footer totalItems={data.totalCount} />
                </div>
                <div
                    className={[
                        styles.panel,
                        styles.filterPanel,
                        isFilterCollapsed ? styles.collapsed : styles.expanded,
                    ].join(' ')}
                >
                    <FilterPanel
                        filters={filters}
                        // onChange={(a) => { console.log('filter changed', a) }}
                        isCollapsed={isFilterCollapsed}
                        onToggleCollapse={handleToggleFilterPanel}
                        table_key="reports"
                        onResetFilters={() => {}}
                    />
                </div>
                <div
                    className={[
                        styles.panel,
                        styles.configPanel,
                        isConfigCollapsed ? styles.collapsed : styles.expanded,
                    ].join(' ')}
                >
                    <ConfigPanel
                        isCollapsed={isConfigCollapsed}
                        onToggleCollapse={handleToggleConfigPanel}
                        modalTableData={[]}
                        table_key="reports"
                        modalTableColumns={[]}
                    />
                </div>
            </section>
        </>
    );
};

const List = () => (
    <TableProvider tableKey="reports">
        <View_Page />
    </TableProvider>
);

export default List;
