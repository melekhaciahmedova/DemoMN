import { useCallback, useEffect, useState } from 'react';
import { MRT_ColumnDef } from 'material-react-table';
import ActionPanel from '@/ui/action-panel';
import { HeaderPanel } from '@/ui/header-panel';
import styles from '@/app/main.module.css';
import { LazyTable } from '@/ui/table/lazy-table';
import Table_Footer from '@/ui/table/table-footer';
import { TableProvider } from '@/ui/table/table-context';
import { useNavigate } from 'react-router';
import { TrashIcon } from '@/shared/icons';
import { showToast } from '@/ui/toast/showToast';
import { useConfirm } from '@/ui/dialog/confirm';
import { muessise_UmumimelumatService } from '../../services/Muessise_Umumimelumat.service';
import { useTableRequestPayload } from '@/shared/hooks/useTableRequestPayload';
import {useTabStore} from '@/features/_settings/layout/header-tab/store/tabStore';
import { generateFiltersFromColumns } from '@/shared/filter/utils/generateColumns';
import { FilterConfig } from '@/shared/filter/types';
import FilterPanel from '@/shared/filter/FilterPanel';
import ConfigPanel from '@/shared/config';


const View_Page = () => {
  const navigate = useNavigate();
  const confirm = useConfirm();
const {addTab} = useTabStore();
  const [data, setData] = useState<{ items: any[]; totalCount: number }>({ items: [], totalCount: 0 });
  const [loading, setLoading] = useState(true);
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
      accessorKey: 'Muessise_Tabelimuessiseler.Tabelimuessiselerinadi',
      header: 'Adı',
      accessorFn: (row) => row?.Muessise_Tabelimuessiseler?.Tabelimuessiselerinadi ?? '',
      filterVariant: 'text',
      size: 150,
      Cell: ({ row }) => row.original?.Muessise_Tabelimuessiseler?.Tabelimuessiselerinadi ?? '',
    },
    
    {
      accessorKey: 'Muessise_Tabelimuessiseler.VOEN',
      header: 'VÖEN',
      accessorFn: (row) => row?.Muessise_Tabelimuessiseler?.VOEN ?? '',
      filterVariant: 'text',
      size: 150,
      Cell: ({ row }) => row.original?.Muessise_Tabelimuessiseler?.VOEN ?? '',
    },
    
    {
      accessorKey: 'Muessise_Tabelimuessiseler.Kassalar_Esas.Identifikasiya',
      header: 'Nömrə',
      accessorFn: (row) => row?.Muessise_Tabelimuessiseler?.Kassalar_Esas.Identifikasiya ?? '',
      filterVariant: 'text',
      size: 150,
      Cell: ({ row }) => row.original?.Muessise_Tabelimuessiseler?.Kassalar_Esas.Identifikasiya ?? '',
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
    setData({items: [],
     totalCount: 0
    });
    try {
      setLoading(true);
      const payload = getPayload();

      const fieldList = columns
        .filter((col) => col.accessorKey && col.accessorKey !== 'actions')
        .map((col) => col.accessorKey)
        .join(',') + ',id';

      const response = await muessise_UmumimelumatService.get(payload, fieldList);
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
      await muessise_UmumimelumatService.delete(id);
      showToast({ label: 'Uğurla silindi', type: 'success' });
      loadData();
    } catch (err) {
      console.error('Silinmə xətası:', err);
      showToast({ label: 'Silinmə zamanı xəta baş verdi', type: 'error' });
    }
  };

  const actionPanelRows = [
    {
      type: 'journal',
      create: true, refresh: true, filter: true, config: true,
      onFilter: handleToggleFilterPanel,
      onConfig: handleToggleConfigPanel,
      onCreate: () => {
        const url = '/muessise_Umumimelumat/create';
        const rawLabel = 'Muessise_Umumimelumat';
        const labelBase = rawLabel?.split('_')?.slice(0, -1)?.join('_') || rawLabel;
        navigate(url);
        addTab({ id: url, label: `${labelBase}_Yarat`, path: url });
      },
      onRefresh: loadData,
    },
  ];

  return (
    <>
      <HeaderPanel label="Müəssisə" />
      <ActionPanel rows={actionPanelRows} />

      <section className={styles.main}>
        <div className={styles.tableArea} style={{
         marginRight: (isFilterCollapsed ? 0 : 280) + (isConfigCollapsed ? 0 : 280) + 'px',
        }}>
          <div className={styles.tableScrollWrapper}>
            <LazyTable
              columns={columns}
              data={data.items}
              enableColumnResizing={false}
              enableMultiSelect={true}
              enableColumnOrdering={false}
              tableKey="reports"
              enableCheckbox={true}
              isLoading={loading}
              getRowId={(r: any) => String(r.id)}
              getRowProps={(row: any) => ({
              onClick: () => {
                  const url = `/muessise_Umumimelumat/${row.id}`;
                  
              
                  const rawLabel = "Muessise_Umumimelumat";
                  const labelBase = rawLabel?.split('_')?.slice(0, -1)?.join('_') || rawLabel;
              
                  navigate(url);
              
                  addTab({
                   id:url,
                   label: `${labelBase}_${row.id}`,
                   path: url,
                  });
              },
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
                    isCollapsed={isFilterCollapsed}
                    onToggleCollapse={handleToggleFilterPanel}
                    table_key="reports"
                    onResetFilters={() => { }}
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