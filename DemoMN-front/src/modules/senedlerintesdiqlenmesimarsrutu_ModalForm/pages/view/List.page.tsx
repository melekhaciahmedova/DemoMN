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
import { senedlerintesdiqlenmesimarsrutu_ModalFormService } from '../../services/Senedlerintesdiqlenmesimarsrutu_ModalForm.service';
import { muessise_TabelimuessiselerService } from '../../../muessise_Tabelimuessiseler/services/Muessise_Tabelimuessiseler.service';
import { useTableRequestPayload } from '@/shared/hooks/useTableRequestPayload';
import { useTabStore } from '@/features/_settings/layout/header-tab/store/tabStore';
import { S_Textbox, S_Catalog, GeneratorTableItem, S_Modal } from '@/ui'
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
  adi: [],
  muessise_Tabelimuessiseler: [],
  ustbolme: [],
  senedinnovu: [],

  };
  const [errors, setErrors] = useState<Record<string, string[]>>(emptyErrors);
  const [muessise_TabelimuessiselerItem, setMuessise_TabelimuessiselerItem] = useState<any>(null);
  const muessise_TabelimuessiselerCatalogColumns = [
    { accessorKey: 'tabelimuessiselerinadi', header: 'Tabelimuessiselerinadi', filterVariant: 'text', size: 150 },
  ];


  type Column = MRT_ColumnDef<any> & {
      endpoint?: string;
      showMoreColumns?: boolean;
  };

  const columns: Column[] = [
   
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

      const response = await senedlerintesdiqlenmesimarsrutu_ModalFormService.get(requestPayload, fieldList);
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
      await senedlerintesdiqlenmesimarsrutu_ModalFormService.delete(id);
      showToast({ label: 'Uğurla silindi', type: 'success' });
      loadData();
    } catch (err) {
      console.error('Silinmə xətası:', err);
      showToast({ label: 'Silinmə zamanı xəta baş verdi', type: 'error' });
    }
  };

  const [values, setValues] = useState({
        kod: '',
        adi: '',
        muessise_TabelimuessiselerId: '',
        ustbolme: '',
        senedinnovu: '',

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
        await senedlerintesdiqlenmesimarsrutu_ModalFormService.update(selectedRow.id, {
          Kod: values.kod,
          Adi: values.adi,
          Muessise_TabelimuessiselerId: values.muessise_TabelimuessiselerId,
          Ustbolme: values.ustbolme,
          Senedinnovu: values.senedinnovu,

        });
        showToast({ label: 'Uğurla yeniləndi', type: 'success' });
      } else {
        await senedlerintesdiqlenmesimarsrutu_ModalFormService.create({
          Kod: values.kod,
          Adi: values.adi,
          Muessise_TabelimuessiselerId: values.muessise_TabelimuessiselerId,
          Ustbolme: values.ustbolme,
          Senedinnovu: values.senedinnovu,

        });

        showToast({ label: 'Uğurla yaradıldı', type: 'success' });
      }

      setOpenCreateModal(false);
      setValues({
        kod: '',
        adi: '',
        muessise_TabelimuessiselerId: '',
        ustbolme: '',
        senedinnovu: '',

      });
        setMuessise_TabelimuessiselerItem(null);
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
        adi: '',
        muessise_TabelimuessiselerId: '',
        ustbolme: '',
        senedinnovu: '',

        });
        setMuessise_TabelimuessiselerItem(null);
        setErrors({
            kod: [],
  adi: [],
  muessise_Tabelimuessiseler: [],
  ustbolme: [],
  senedinnovu: [],

        });
        setOpenCreateModal(true);
      },
      onRefresh: loadData,
    },
  ];

  return (
    <>
      <HeaderPanel label="" />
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

                    const res = await senedlerintesdiqlenmesimarsrutu_ModalFormService.getById(id);
                    const data = res.data;

                    setSelectedRow(data);

                  setValues({
                    kod: data.kod,
                    adi: data.adi,
                    muessise_TabelimuessiselerId: data.muessise_TabelimuessiselerId ?? '',
                    ustbolme: data.ustbolme,
                    senedinnovu: data.senedinnovu,

                  });

                  setMuessise_TabelimuessiselerItem(
                    data.Muessise_Tabelimuessiseler
                      ? {
                          id: data.Muessise_Tabelimuessiseler.id,
                          label: '{Tabelimuessiselerinadi}',
                          Tabelimuessiselerinadi: data.Muessise_Tabelimuessiseler.tabelimuessiselerinadi,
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
            write: true, writeAndClose: true,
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
      <S_Textbox
        col={1}
        row={2}
        rowSpan={1}
        label="Adı"
        errorText={errors?.adi?.[0]  }
        value={values?.adi || ''}
        onChange={(val: any) => handleFieldChange('adi', val)}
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
        row={3}
        rowSpan={1}
        label="Müəssisə"
        errorText={errors?.muessise_Tabelimuessiseler?.[0]  }
        value={muessise_TabelimuessiselerItem ? [muessise_TabelimuessiselerItem] : []}
        onChange={(val: any) => {
          const item = Array.isArray(val) ? val[0] : val;
          setMuessise_TabelimuessiselerItem(item ?? null);
          setValues((prev: any) => ({ ...prev, muessise_TabelimuessiselerId: item?.id ?? '' }));
        }}
        labelColSpan={2}
        inputColSpan={10}
        labelPosition="left"
        hasLabel={true}
        labelStyle={{ backgroundColor: "#ffffff", color: "#000000", fontSize: 12, fontWeight: 600 }}
        selectedId={ values?.muessise_TabelimuessiselerId }
        showMoreColumns={muessise_TabelimuessiselerCatalogColumns}
        getLabel={(item: any) => item.label}
        getRowId={(item: any) => item.id}
        remote={{
          columns: muessise_TabelimuessiselerCatalogColumns,
          fetcher: (payload, fieldList) => muessise_TabelimuessiselerService.get(payload, fieldList),
          mapItems: (response) => {
            const items = response?.data?.items ?? [];
            return items.map((item: any) => ({
              id: item.id,
              label: item.tabelimuessiselerinadi,
              tabelimuessiselerinadi: item.tabelimuessiselerinadi,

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
        row={4}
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
        placeholder="self reference olacaq"
        placeholderStyle={{ color: "#b2b2b2", fontSize: 12, fontWeight: 600 }}
        descriptionStyle={{ color: "#000000", fontSize: 12, fontWeight: 600 }}
        backgroundColor="#ffffff"
      />
      <GeneratorTableItem
        col={1}
        row={7}
        colSpan={12}
        rowSpan={8}
        label="Table"
        requestService={{ length: 4 }}
        navigation="senedlerintesdiqlenmesimarsrutu_ModalForm"
        tabId={values?.id}
        onChange={(rows: any[]) => {
onChange({
     modalFormRows : rows,
});
}}
        item={{
            id: "modalForm-table",
            type: "table",
            rows: values?.modalFormRows || [],
            columns :modalFormColumns,
            inputProps: {
                            tableConfig: {
                                                title: "ModalForm"
                                            }
                        }
        }}
      />
      <S_Textbox
        col={1}
        row={5}
        rowSpan={1}
        label="Sənədin növü"
        errorText={errors?.senedinnovu?.[0]  }
        value={values?.senedinnovu || ''}
        onChange={(val: any) => handleFieldChange('senedinnovu', val)}
        labelColSpan={2}
        inputColSpan={10}
        labelPosition="left"
        hasLabel={true}
        labelStyle={{ backgroundColor: "#ffffff", color: "#000000", fontSize: 12, fontWeight: 600 }}
        inputTextStyle={{ color: "#000000", fontSize: 12, fontWeight: 600 }}
        placeholder="Sənədlərin siyahısı olacaq"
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