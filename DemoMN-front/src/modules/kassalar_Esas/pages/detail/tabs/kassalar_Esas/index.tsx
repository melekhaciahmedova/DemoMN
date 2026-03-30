import { S_Textbox, S_Catalog } from '@/ui'
import React, { forwardRef,useState } from 'react'
import styles from '@/app/main.module.css'
import { TabRef } from '@/modules/kassalar_Esas/types/tab-ref'
import { useTableRequestPayload } from '@/shared/hooks/useTableRequestPayload'
import { muessise_TabelimuessiselerService } from '@/modules/muessise_Tabelimuessiseler/services/Muessise_Tabelimuessiseler.service'
import { catalog69c9533c035ef67479d606c9_EsasService } from '@/modules/catalog69c9533c035ef67479d606c9_Esas/services/Catalog69c9533c035ef67479d606c9_Esas.service'



interface Kassalar_EsasTabProps {
  values: {
    adi: string;
valyuta: string;
identifikasiya: string;

  };
  onChange: (vals: any) => void;
  errors: Record<string, string[]>;
}

const Kassalar_EsasTab = forwardRef<TabRef, Kassalar_EsasTabProps>(({ values, onChange, errors }, ref) => {

 const [muessise_TabelimuessiselerItem, setMuessise_TabelimuessiselerItem] = useState<any | null>(null);
 const [catalog69c9533c035ef67479d606c9_EsasItem, setCatalog69c9533c035ef67479d606c9_EsasItem] = useState<any | null>(null);
    
    

   const normalizedValues = {
     ...values,

    }

    const { getPayload } = useTableRequestPayload();
    const payload = getPayload();


    const handleFieldChange = (name: string, value: any) => {
     if (value && typeof value === 'object' && 'checked' in value) {
        onChange({ ...normalizedValues, [name]: value.checked === true })
        return
     }

     if (value?.target) {
        const t = value.target
        const extracted =
         t.type === 'checkbox' ? !!t.checked : t.value
        onChange({ ...normalizedValues, [name]: extracted })
        return
     }

     onChange({ ...normalizedValues, [name]: value })
    }


const muessise_TabelimuessiselerCatalogColumns = [
 { accessorKey: 'tabelimuessiselerinadi', header: 'Tabelimuessiselerinadi', filterVariant: 'text', placeholder: 'Tabelimuessiselerinadi' },
 { accessorKey: 'id', header: 'ID', filterVariant: 'text', placeholder: 'ID' },
];
const catalog69c9533c035ef67479d606c9_EsasCatalogColumns = [
 { accessorKey: 'textBox', header: 'TextBox', filterVariant: 'text', placeholder: 'TextBox' },
 { accessorKey: 'id', header: 'Id', filterVariant: 'text', placeholder: 'Id' },
];


  return (
    <div className={styles.wrapper}>
      <S_Textbox
        col={1}
        row={1}
        rowSpan={1}
        label="Adı"
        errorText={errors?.adi?.[0]  }
        value={values?.adi || ''}
        onChange={(val: any) => handleFieldChange('adi', val)}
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
      <S_Catalog
        col={1}
        row={2}
        rowSpan={1}
        label="Müəssisə"
        errorText={errors?.muessise_Tabelimuessiseler?.[0]  }
        value={muessise_TabelimuessiselerItem ? [muessise_TabelimuessiselerItem] : []}
        onChange={(val: any) => {
          const item = Array.isArray(val) ? val[0] : val;
          setMuessise_TabelimuessiselerItem(item ?? null);
          onChange({ ...values, muessise_TabelimuessiselerId: item?.id ?? '' });
        }}
        labelColSpan={2}
        inputColSpan={4}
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
        row={3}
        rowSpan={1}
        label="Valyuta"
        errorText={errors?.valyuta?.[0]  }
        value={values?.valyuta || ''}
        onChange={(val: any) => handleFieldChange('valyuta', val)}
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
      <S_Catalog
        col={1}
        row={4}
        rowSpan={1}
        label="Uçot hesabı"
        errorText={errors?.catalog69c9533c035ef67479d606c9_Esas?.[0]  }
        value={catalog69c9533c035ef67479d606c9_EsasItem ? [catalog69c9533c035ef67479d606c9_EsasItem] : []}
        onChange={(val: any) => {
          const item = Array.isArray(val) ? val[0] : val;
          setCatalog69c9533c035ef67479d606c9_EsasItem(item ?? null);
          onChange({ ...values, catalog69c9533c035ef67479d606c9_EsasId: item?.id ?? '' });
        }}
        labelColSpan={2}
        inputColSpan={4}
        labelPosition="left"
        hasLabel={true}
        labelStyle={{ backgroundColor: "#ffffff", color: "#000000", fontSize: 12, fontWeight: 600 }}
        selectedId={ values?.catalog69c9533c035ef67479d606c9_EsasId }
        showMoreColumns={catalog69c9533c035ef67479d606c9_EsasCatalogColumns}
        getLabel={(item: any) => item.label}
        getRowId={(item: any) => item.id}
        remote={{
          columns: catalog69c9533c035ef67479d606c9_EsasCatalogColumns,
          fetcher: (payload, fieldList) => catalog69c9533c035ef67479d606c9_EsasService.get(payload, fieldList),
          mapItems: (response) => {
            const items = response?.data?.items ?? [];
            return items.map((item: any) => ({
              id: item.id,
              label: item.textBox,
              textBox: item.textBox,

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
        row={5}
        rowSpan={1}
        label="Identifikasiya"
        errorText={errors?.identifikasiya?.[0]  }
        value={values?.identifikasiya || ''}
        onChange={(val: any) => handleFieldChange('identifikasiya', val)}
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
  );
});

export default Kassalar_EsasTab;