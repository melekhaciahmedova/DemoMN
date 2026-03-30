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
import { tesdiqedensexslerucunrollar_Service } from '../../services/Tesdiqedensexslerucunrollar_.service';
import { mesuliyyetRoluService } from '../../../mesuliyyetRolu/services/MesuliyyetRolu.service';
import { useTableRequestPayload } from '@/shared/hooks/useTableRequestPayload';
import { useTabStore } from '@/features/_settings/layout/header-tab/store/tabStore';
import { S_Textbox, S_Catalog, S_Checkbox, S_Modal } from '@/ui'
import { generateFiltersFromColumns } from '@/shared/filter/utils/generateColumns';
import { FilterConfig } from '@/shared/filter/types';
import FilterPanel from '@/shared/filter/FilterPanel';
import ConfigPanel from '@/shared/config';

const View_Page = () => {
  const navigate = useNavigate();
  const confirm = useConfirm();
  const { addTab } = useTabStore();
  const [data, setData] = useState<{ items: any[]; totalCount: number }>({ items: [], totalCount: 0 });
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState<FilterConfig[]>([]);
  const [openCreateModal, setOpenCreateModal] = useState(false);
  const [selectedRow, setSelectedRow] = useState<any>(null);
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

  const emptyErrors: Record<string, string[]> = {
  kod: [],
  mesuliyyetRolu: [],
  capucun: [],
  yonlendirmeyeicazeverilir: [],

  };
  const [errors, setErrors] = useState<Record<string, string[]>>(emptyErrors);
  const [mesuliyyetRoluItem, setMesuliyyetRoluItem] = useState<any>(null);
  const mesuliyyetRoluCatalogColumns = [
    { accessorKey: 'id', header: 'Id', filterVariant: 'text', size: 150 },
    { accessorKey: 'value', header: 'Value', filterVariant: 'text', size: 150 },
  ];


  type Column = MRT_ColumnDef<any> & {
      endpoint?: string;
      showMoreColumns?: boolean;
  };

  const columns: Column[] = [
       {
      accessorKey: 'Capucun',
      header: 'Adı',
      filterVariant: 'text',
      size: 150,
    },
    {
      accessorKey: 'Kod',
      header: 'Kod',
      filterVariant: 'text',
      size: 150,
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

  const { getPayload } = useTableRequestPayload();
  const payload = getPayload();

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

  const loadData = useCallback(async () => {
    setData({
      items: [],
      totalCount: 0
    });
    try {
      setLoading(true);
      const requestPayload = getPayload();

      const fieldList = columns
        .filter((col) => col.accessorKey && col.accessorKey !== 'actions')
        .map((col) => col.accessorKey)
        .join(',') + ',id';

      const response = await tesdiqedensexslerucunrollar_Service.get(requestPayload, fieldList);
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
      await tesdiqedensexslerucunrollar_Service.delete(id);
      showToast({ label: 'Uğurla silindi', type: 'success' });
      loadData();
    } catch (err) {
      console.error('Silinmə xətası:', err);
      showToast({ label: 'Silinmə zamanı xəta baş verdi', type: 'error' });
    }
  };

  const [values, setValues] = useState({
        kod: '',
        mesuliyyetRoluId: '',
        capucun: '',
        yonlendirmeyeicazeverilir: false,

  });

  const normalizedValues = {
    ...values,
  };

  const handleFieldChange = (name: string, value: any) => {
    if (value?.target) {
      setValues((prev) => ({
        ...prev,
        [name]: value.target.value,
      }));
    } else {
      setValues((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };


  const handleCreate = async () => {
    try {
      if (selectedRow) {
        await tesdiqedensexslerucunrollar_Service.update(selectedRow.id, {
          Kod: values.kod,
          MesuliyyetRoluId: values.mesuliyyetRoluId,
          Capucun: values.capucun,
          Yonlendirmeyeicazeverilir: values.yonlendirmeyeicazeverilir,

        });
        showToast({ label: 'Uğurla yeniləndi', type: 'success' });
      } else {
        await tesdiqedensexslerucunrollar_Service.create({
          Kod: values.kod,
          MesuliyyetRoluId: values.mesuliyyetRoluId,
          Capucun: values.capucun,
          Yonlendirmeyeicazeverilir: values.yonlendirmeyeicazeverilir,

        });

        showToast({ label: 'Uğurla yaradıldı', type: 'success' });
      }

      setOpenCreateModal(false);
      setValues({
        kod: '',
        mesuliyyetRoluId: '',
        capucun: '',
        yonlendirmeyeicazeverilir: false,

      });
        setMesuliyyetRoluItem(null);
      setSelectedRow(null);

      loadData();
    } catch {
      showToast({ label: 'Əməliyyat zamanı xəta', type: 'error' });
    }
  };

  const actionPanelRows = [
    {
      type: 'journal',
      create: true, refresh: true, filter: true, config: true,
      onFilter: handleToggleFilterPanel,
      onConfig: handleToggleConfigPanel,
      onCreate: () => {
        setSelectedRow(null);
        setValues({
                  kod: '',
        mesuliyyetRoluId: '',
        capucun: '',
        yonlendirmeyeicazeverilir: false,

        });
        setMesuliyyetRoluItem(null);
        setErrors({
            kod: [],
  mesuliyyetRolu: [],
  capucun: [],
  yonlendirmeyeicazeverilir: [],

        });
        setOpenCreateModal(true);
      },
      onRefresh: loadData,
    },
  ];

  return (
    <>
      <HeaderPanel label="Təsdiq edən şəxslər üçün rollar" />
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
                onClick: async () => {
                  const id = row.original.id;

                  try {
                    setLoading(true);

                    const res = await tesdiqedensexslerucunrollar_Service.getById(id);
                    const data = res.data;

                    setSelectedRow(data);

                  setValues({
                    kod: data.kod,
                    mesuliyyetRoluId: data.mesuliyyetRoluId ?? '',
                    capucun: data.capucun,
                    yonlendirmeyeicazeverilir: data.yonlendirmeyeicazeverilir,

                  });

                  setMesuliyyetRoluItem(
                    data.MesuliyyetRolu
                      ? {
                          id: data.MesuliyyetRolu.id,
                          label: '{Value}',
                          Value: data.MesuliyyetRolu.value,
                        }
                      : null
                  );


                    setOpenCreateModal(true);
                  } catch (err) {
                    console.error("GetById error:", err);
                    showToast({
                      label: "Məlumat yüklənərkən xəta baş verdi",
                      type: "error",
                    });
                  } finally {
                    setLoading(false);
                  }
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
      <S_Modal
        open={openCreateModal}
        onOpenChange={setOpenCreateModal}
        size="md"
        title={<HeaderPanel label={selectedRow ? "Update Modal" : "Create Modal"} />}
      >
        <ActionPanel
          rows={[{
            type: 'document',
            write: true, writeAndClose: true, create: true, refresh: true,
            onWriteAndClose: handleCreate
          }]}
        />
        <div className={styles.wrapper}>

              <S_Textbox
        col={1}
        row={1}
        rowSpan={1}
        label="Kod"
        errorText={errors?.kod?.[0]  }
        value={values?.kod || ''}
        onChange={(val: any) => handleFieldChange('kod', val)}
        labelColSpan={2}
        inputColSpan={10}
        labelPosition="left"
        hasLabel={true}
        labelStyle={{ backgroundColor: "#ffffff", color: "#000000", fontSize: 12, fontWeight: 600 }}
        inputTextStyle={{ color: "#000000", fontSize: 12, fontWeight: 600 }}
        placeholderStyle={{ color: "#b2b2b2", fontSize: 12, fontWeight: 600 }}
        descriptionStyle={{ color: "#000000", fontSize: 12, fontWeight: 600 }}
        backgroundColor="#ffffff"
      />
      <S_Catalog
        col={1}
        row={2}
        rowSpan={1}
        label="Məsuliyyət rolu"
        errorText={errors?.mesuliyyetRolu?.[0]  }
        value={mesuliyyetRoluItem ? [mesuliyyetRoluItem] : []}
        onChange={(val: any) => {
          const item = Array.isArray(val) ? val[0] : val;
          setMesuliyyetRoluItem(item ?? null);
          setValues((prev: any) => ({ ...prev, mesuliyyetRoluId: item?.id ?? '' }));
        }}
        labelColSpan={2}
        inputColSpan={10}
        labelPosition="left"
        hasLabel={true}
        labelStyle={{ backgroundColor: "#ffffff", color: "#000000", fontSize: 12, fontWeight: 600 }}
        selectedId={ values?.mesuliyyetRoluId }
        showMoreColumns={mesuliyyetRoluCatalogColumns}
        getLabel={(item: any) => item.label}
        getRowId={(item: any) => item.id}
        remote={{
          columns: mesuliyyetRoluCatalogColumns,
          fetcher: (payload, fieldList) => mesuliyyetRoluService.get(payload, fieldList),
          mapItems: (response) => {
            const items = response?.data?.items ?? [];
            return items.map((item: any) => ({
              id: item.id,
              label: item.value,
              value: item.value,

            }));
          },
          mapTotalCount: (response) => response?.data?.totalCount,
          enabled: true,
          deps : [payload],
          payload : payload,
        }}
      />
      <S_Textbox
        col={1}
        row={3}
        rowSpan={1}
        label="Çap üçün"
        errorText={errors?.capucun?.[0]  }
        value={values?.capucun || ''}
        onChange={(val: any) => handleFieldChange('capucun', val)}
        labelColSpan={2}
        inputColSpan={10}
        labelPosition="left"
        hasLabel={true}
        labelStyle={{ backgroundColor: "#ffffff", color: "#000000", fontSize: 12, fontWeight: 600 }}
        inputTextStyle={{ color: "#000000", fontSize: 12, fontWeight: 600 }}
        placeholderStyle={{ color: "#b2b2b2", fontSize: 12, fontWeight: 600 }}
        descriptionStyle={{ color: "#000000", fontSize: 12, fontWeight: 600 }}
        backgroundColor="#ffffff"
      />
      <S_Checkbox
        col={1}
        row={4}
        colSpan={4}
        rowSpan={1}
        label="Yönləndirməyə icazə verilir"
        labelColSpan={1}
        inputColSpan={1}
        labelPosition="left"
        hasLabel={true}
        errorText={errors?.yonlendirmeyeicazeverilir?.[0]}
        checked={normalizedValues?.yonlendirmeyeicazeverilir}
        onCheckedChange={(val: any) => handleFieldChange('yonlendirmeyeicazeverilir', val.checked === true)}
        labelStyle={{ backgroundColor: "#ffffff", color: "#000000", fontSize: 12, fontWeight: 600 }}
      />
 

        </div>
      </S_Modal>
    </>
  );
};

const List = () => (
  <TableProvider tableKey="reports">
    <View_Page />
  </TableProvider>
);

export default List;