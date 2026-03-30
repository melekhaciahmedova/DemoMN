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
import { funksionaltesnifatmaddesi_Service } from '../../services/Funksionaltesnifatmaddesi_.service';
import { useTableRequestPayload } from '@/shared/hooks/useTableRequestPayload';
import { useTabStore } from '@/features/_settings/layout/header-tab/store/tabStore';
import { S_Textbox, S_NumberBox, S_Modal } from '@/ui'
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
  madde: [],
  budceseviyyesininkodu: [],
  ardicilliqCapformaucun: [],
  tesviri: [],
  ustbolme: [],

  };
  const [errors, setErrors] = useState<Record<string, string[]>>(emptyErrors);

  type Column = MRT_ColumnDef<any> & {
      endpoint?: string;
      showMoreColumns?: boolean;
  };

  const columns: Column[] = [
       {
      accessorKey: 'Tesviri',
      header: 'Adı',
      filterVariant: 'text',
      size: 150,
    },
    {
      accessorKey: 'Madde',
      header: 'Kodu',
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

      const response = await funksionaltesnifatmaddesi_Service.get(requestPayload, fieldList);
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
      await funksionaltesnifatmaddesi_Service.delete(id);
      showToast({ label: 'Uğurla silindi', type: 'success' });
      loadData();
    } catch (err) {
      console.error('Silinmə xətası:', err);
      showToast({ label: 'Silinmə zamanı xəta baş verdi', type: 'error' });
    }
  };

  const [values, setValues] = useState({
        madde: '',
        budceseviyyesininkodu: '',
        ardicilliqCapformaucun: '',
        tesviri: '',
        ustbolme: '',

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
        await funksionaltesnifatmaddesi_Service.update(selectedRow.id, {
          Madde: values.madde,
          Budceseviyyesininkodu: values.budceseviyyesininkodu,
          ArdicilliqCapformaucun: values.ardicilliqCapformaucun,
          Tesviri: values.tesviri,
          Ustbolme: values.ustbolme,

        });
        showToast({ label: 'Uğurla yeniləndi', type: 'success' });
      } else {
        await funksionaltesnifatmaddesi_Service.create({
          Madde: values.madde,
          Budceseviyyesininkodu: values.budceseviyyesininkodu,
          ArdicilliqCapformaucun: values.ardicilliqCapformaucun,
          Tesviri: values.tesviri,
          Ustbolme: values.ustbolme,

        });

        showToast({ label: 'Uğurla yaradıldı', type: 'success' });
      }

      setOpenCreateModal(false);
      setValues({
        madde: '',
        budceseviyyesininkodu: '',
        ardicilliqCapformaucun: '',
        tesviri: '',
        ustbolme: '',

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
                  madde: '',
        budceseviyyesininkodu: '',
        ardicilliqCapformaucun: '',
        tesviri: '',
        ustbolme: '',

        });
        setErrors({
            madde: [],
  budceseviyyesininkodu: [],
  ardicilliqCapformaucun: [],
  tesviri: [],
  ustbolme: [],

        });
        setOpenCreateModal(true);
      },
      onRefresh: loadData,
    },
  ];

  return (
    <>
      <HeaderPanel label="Funksional təsnifat maddəsi" />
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

                    const res = await funksionaltesnifatmaddesi_Service.getById(id);
                    const data = res.data;

                    setSelectedRow(data);

                  setValues({
                    madde: data.madde,
                    budceseviyyesininkodu: data.budceseviyyesininkodu,
                    ardicilliqCapformaucun: data.ardicilliqCapformaucun,
                    tesviri: data.tesviri,
                    ustbolme: data.ustbolme,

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
        label="Maddə"
        errorText={errors?.madde?.[0]  }
        value={values?.madde || ''}
        onChange={(val: any) => handleFieldChange('madde', val)}
        labelColSpan={2}
        inputColSpan={10}
        labelPosition="left"
        hasLabel={true}
        labelStyle={{ backgroundColor: "#ffffff", color: "#000000", fontSize: 12, fontWeight: 600 }}
        inputTextStyle={{ color: "#000000", fontSize: 12, fontWeight: 600 }}
        placeholder="211000"
        placeholderStyle={{ color: "#b2b2b2", fontSize: 12, fontWeight: 600 }}
        descriptionStyle={{ color: "#000000", fontSize: 12, fontWeight: 600 }}
        backgroundColor="#ffffff"
      />
      <S_Textbox
        col={1}
        row={4}
        rowSpan={1}
        label="Büdcə səviyyəsinin kodu"
        errorText={errors?.budceseviyyesininkodu?.[0]  }
        value={values?.budceseviyyesininkodu || ''}
        onChange={(val: any) => handleFieldChange('budceseviyyesininkodu', val)}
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
      <S_NumberBox
        col={1}
        row={5}
        rowSpan={1}
        label="Ardıcıllıq (Çap forma üçün)"
        errorText={errors?.ardicilliqCapformaucun?.[0]  }
        value={values?.ardicilliqCapformaucun || 0}
        onNumberChange={(val: any) => {
         const backendVal = val ? val.toString().replace(/ /g, '').replace(',', '.') : '';
         handleFieldChange('ardicilliqCapformaucun', backendVal);
        }}
        labelColSpan={2}
        inputColSpan={10}
        labelPosition="left"
        hasLabel={true}
        labelStyle={{ backgroundColor: "#ffffff", color: "#000000", fontSize: 12, fontWeight: 600 }}
        inputTextStyle={{ color: "#000000", fontSize: 12, fontWeight: 600 }}
        placeholder="0.0000"
        placeholderStyle={{ color: "#b2b2b2", fontSize: 12, fontWeight: 600 }}
        descriptionStyle={{ color: "#000000", fontSize: 12, fontWeight: 600 }}
        useGrouping={true}
        backgroundColor="#ffffff"
        numberType="decimal"
      />
      <S_Textbox
        col={1}
        row={2}
        rowSpan={1}
        label="Təsviri"
        errorText={errors?.tesviri?.[0]  }
        value={values?.tesviri || ''}
        onChange={(val: any) => handleFieldChange('tesviri', val)}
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
      <S_Textbox
        col={1}
        row={3}
        rowSpan={1}
        label="Üst bölmə"
        errorText={errors?.ustbolme?.[0]  }
        value={values?.ustbolme || ''}
        onChange={(val: any) => handleFieldChange('ustbolme', val)}
        labelColSpan={2}
        inputColSpan={10}
        labelPosition="left"
        hasLabel={true}
        labelStyle={{ backgroundColor: "#ffffff", color: "#000000", fontSize: 12, fontWeight: 600 }}
        inputTextStyle={{ color: "#000000", fontSize: 12, fontWeight: 600 }}
        placeholder="self reference catalog olacaq"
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