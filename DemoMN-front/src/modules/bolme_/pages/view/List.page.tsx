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
import { bolme_Service } from '../../services/Bolme_.service';
import { useTableRequestPayload } from '@/shared/hooks/useTableRequestPayload';
import { useTabStore } from '@/features/_settings/layout/header-tab/store/tabStore';
import { S_Textbox, S_Checkbox, S_Modal } from '@/ui'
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
  bolme: [],
  registerehereketedilmesin: [],
  tesviriad: [],

  };
  const [errors, setErrors] = useState<Record<string, string[]>>(emptyErrors);

  type Column = MRT_ColumnDef<any> & {
      endpoint?: string;
      showMoreColumns?: boolean;
  };

  const columns: Column[] = [
       {
      accessorKey: 'Tesviriad',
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

      const response = await bolme_Service.get(requestPayload, fieldList);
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
      await bolme_Service.delete(id);
      showToast({ label: 'Uğurla silindi', type: 'success' });
      loadData();
    } catch (err) {
      console.error('Silinmə xətası:', err);
      showToast({ label: 'Silinmə zamanı xəta baş verdi', type: 'error' });
    }
  };

  const [values, setValues] = useState({
        kod: '',
        bolme: '',
        registerehereketedilmesin: false,
        tesviriad: '',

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
        await bolme_Service.update(selectedRow.id, {
          Kod: values.kod,
          Bolme: values.bolme,
          Registerehereketedilmesin: values.registerehereketedilmesin,
          Tesviriad: values.tesviriad,

        });
        showToast({ label: 'Uğurla yeniləndi', type: 'success' });
      } else {
        await bolme_Service.create({
          Kod: values.kod,
          Bolme: values.bolme,
          Registerehereketedilmesin: values.registerehereketedilmesin,
          Tesviriad: values.tesviriad,

        });

        showToast({ label: 'Uğurla yaradıldı', type: 'success' });
      }

      setOpenCreateModal(false);
      setValues({
        kod: '',
        bolme: '',
        registerehereketedilmesin: false,
        tesviriad: '',

      });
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
        bolme: '',
        registerehereketedilmesin: false,
        tesviriad: '',

        });
        setErrors({
            kod: [],
  bolme: [],
  registerehereketedilmesin: [],
  tesviriad: [],

        });
        setOpenCreateModal(true);
      },
      onRefresh: loadData,
    },
  ];

  return (
    <>
      <HeaderPanel label="Bölmə" />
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

                    const res = await bolme_Service.getById(id);
                    const data = res.data;

                    setSelectedRow(data);

                  setValues({
                    kod: data.kod,
                    bolme: data.bolme,
                    registerehereketedilmesin: data.registerehereketedilmesin,
                    tesviriad: data.tesviriad,

                  });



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
        inputColSpan={4}
        labelPosition="left"
        hasLabel={true}
        labelStyle={{ backgroundColor: "#ffffff", color: "#000000", fontSize: 12, fontWeight: 600 }}
        inputTextStyle={{ color: "#000000", fontSize: 12, fontWeight: 600 }}
        placeholderStyle={{ color: "#b2b2b2", fontSize: 12, fontWeight: 600 }}
        descriptionStyle={{ color: "#000000", fontSize: 12, fontWeight: 600 }}
        backgroundColor="#ffffff"
      />
      <S_Textbox
        col={1}
        row={2}
        rowSpan={1}
        label="Bölmə"
        errorText={errors?.bolme?.[0]  }
        value={values?.bolme || ''}
        onChange={(val: any) => handleFieldChange('bolme', val)}
        labelColSpan={2}
        inputColSpan={4}
        labelPosition="left"
        hasLabel={true}
        labelStyle={{ backgroundColor: "#ffffff", color: "#000000", fontSize: 12, fontWeight: 600 }}
        inputTextStyle={{ color: "#000000", fontSize: 12, fontWeight: 600 }}
        placeholderStyle={{ color: "#b2b2b2", fontSize: 12, fontWeight: 600 }}
        descriptionStyle={{ color: "#000000", fontSize: 12, fontWeight: 600 }}
        backgroundColor="#ffffff"
      />
      <S_Checkbox
        col={7}
        row={1}
        colSpan={4}
        rowSpan={1}
        label="Registerə hərəkət edilməsin"
        labelColSpan={1}
        inputColSpan={1}
        labelPosition="left"
        hasLabel={true}
        errorText={errors?.registerehereketedilmesin?.[0]}
        checked={normalizedValues?.registerehereketedilmesin}
        onCheckedChange={(val: any) => handleFieldChange('registerehereketedilmesin', val.checked === true)}
        labelStyle={{ backgroundColor: "#ffffff", color: "#000000", fontSize: 12, fontWeight: 600 }}
      />
      <S_Textbox
        col={7}
        row={2}
        rowSpan={1}
        label="Təsviri ad"
        errorText={errors?.tesviriad?.[0]  }
        value={values?.tesviriad || ''}
        onChange={(val: any) => handleFieldChange('tesviriad', val)}
        labelColSpan={2}
        inputColSpan={4}
        labelPosition="left"
        hasLabel={true}
        labelStyle={{ backgroundColor: "#ffffff", color: "#000000", fontSize: 12, fontWeight: 600 }}
        inputTextStyle={{ color: "#000000", fontSize: 12, fontWeight: 600 }}
        placeholderStyle={{ color: "#b2b2b2", fontSize: 12, fontWeight: 600 }}
        descriptionStyle={{ color: "#000000", fontSize: 12, fontWeight: 600 }}
        backgroundColor="#ffffff"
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