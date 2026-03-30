import { S_Textbox, S_Catalog, S_RadioGroup, S_GroupBox, S_DatePicker } from '@/ui'
import React, { forwardRef,useState } from 'react'
import styles from '@/app/main.module.css'
import { TabRef } from '@/modules/imzahuququolanSexsler_Esas/types/tab-ref'
import { useTableRequestPayload } from '@/shared/hooks/useTableRequestPayload'
import { muessise_TabelimuessiselerService } from '@/modules/muessise_Tabelimuessiseler/services/Muessise_Tabelimuessiseler.service'
import { vezifeler_EsasService } from '@/modules/vezifeler_Esas/services/Vezifeler_Esas.service'



interface ImzahuququolanSexsler_EsasTabProps {
  values: {
    nomre: string;
kod: string;
mesulsexs: string;
capucunvezifetesviri: string;
isadi: string;
statcedveliuzrevezife: string;

  };
  onChange: (vals: any) => void;
  errors: Record<string, string[]>;
}

const ImzahuququolanSexsler_EsasTab = forwardRef<TabRef, ImzahuququolanSexsler_EsasTabProps>(({ values, onChange, errors }, ref) => {

 const [muessise_TabelimuessiselerItem, setMuessise_TabelimuessiselerItem] = useState<any | null>(null);
 const [vezifeler_EsasItem, setVezifeler_EsasItem] = useState<any | null>(null);
    
    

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
const vezifeler_EsasCatalogColumns = [
 { accessorKey: 'adi', header: 'Adi', filterVariant: 'text', placeholder: 'Adi' },
 { accessorKey: 'id', header: 'Id', filterVariant: 'text', placeholder: 'Id' },
];


  return (
    <div className={styles.wrapper}>
      <S_Textbox
        col={1}
        row={1}
        rowSpan={1}
        label="Nömrə"
        errorText={errors?.nomre?.[0]  }
        value={values?.nomre || ''}
        onChange={(val: any) => handleFieldChange('nomre', val)}
        labelColSpan={1}
        inputColSpan={2}
        labelPosition="left"
        hasLabel={true}
        labelStyle={{ backgroundColor: "#ffffff", color: "#000000", fontSize: 12, fontWeight: 600 }}
        inputTextStyle={{ color: "#000000", fontSize: 12, fontWeight: 600 }}
        placeholderStyle={{ color: "#b2b2b2", fontSize: 12, fontWeight: 600 }}
        descriptionStyle={{ color: "#000000", fontSize: 12, fontWeight: 600 }}
        backgroundColor="#ffffff"
      />
      <S_Textbox
        col={4}
        row={1}
        rowSpan={1}
        label="Kod"
        errorText={errors?.kod?.[0]  }
        value={values?.kod || ''}
        onChange={(val: any) => handleFieldChange('kod', val)}
        labelColSpan={1}
        inputColSpan={2}
        labelPosition="left"
        hasLabel={true}
        labelStyle={{ backgroundColor: "#ffffff", color: "#000000", fontSize: 12, fontWeight: 600 }}
        inputTextStyle={{ color: "#000000", fontSize: 12, fontWeight: 600 }}
        placeholderStyle={{ color: "#b2b2b2", fontSize: 12, fontWeight: 600 }}
        descriptionStyle={{ color: "#000000", fontSize: 12, fontWeight: 600 }}
        backgroundColor="#ffffff"
      />
      <S_Textbox
        col={7}
        row={1}
        rowSpan={1}
        label="Məsul şəxs"
        errorText={errors?.mesulsexs?.[0]  }
        value={values?.mesulsexs || ''}
        onChange={(val: any) => handleFieldChange('mesulsexs', val)}
        labelColSpan={2}
        inputColSpan={4}
        labelPosition="left"
        hasLabel={true}
        labelStyle={{ backgroundColor: "#ffffff", color: "#000000", fontSize: 12, fontWeight: 600 }}
        inputTextStyle={{ color: "#000000", fontSize: 12, fontWeight: 600 }}
        placeholder="Catalog olacaq"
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
        labelColSpan={1}
        inputColSpan={5}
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
      <S_RadioGroup
        col={1}
        row={3}
        colSpan={5}
        rowSpan={1}
        errorText={errors?.muessiseShexs?.[0]}
        value={values?.muessiseShexs}
        onChange={(val: any) => handleFieldChange('muessiseShexs', val)}
        labelColSpan={1}
        inputColSpan={1}
        labelPosition="left"
        hasLabel={true}
        labelStyle={{ backgroundColor: "#ffffff", color: "#000000", fontSize: 12, fontWeight: 600 }}
        options={[{ value: 1, label: "Müəssisənin əsas məsul şəxsi" }, { value: 2, label: "Sənədləri imzalamaq hüququ olan şəxs" }]}
        direction="horizontal"
      />
      <S_GroupBox
        col={1}
        row={4}
        colSpan={6}
        rowSpan={3}
        label="Field"
        title="Etibarlılıq dövrü"
        titleColor="#000000"
        backgroundColor="#ffffff"
      >
        <S_DatePicker
        col={1}
        row={2}
        rowSpan={1}
        label="Başlama"
        error={errors?.etibarliliqdovru_Baslama?.[0]  }
        value={values?.etibarliliqdovru_Baslama || null}
        onChange={(val: any) => handleFieldChange('etibarliliqdovru_Baslama', val)}
        labelColSpan={1}
        inputColSpan={2}
        labelPosition="left"
        hasLabel={true}
        labelStyle={{ backgroundColor: "#ffffff", color: "#000000", fontSize: 12, fontWeight: 600 }}
        />
        <S_DatePicker
        col={4}
        row={2}
        rowSpan={1}
        label="Bitmə"
        error={errors?.etibarliliqdovru_Bitme?.[0]  }
        value={values?.etibarliliqdovru_Bitme || null}
        onChange={(val: any) => handleFieldChange('etibarliliqdovru_Bitme', val)}
        labelColSpan={1}
        inputColSpan={2}
        labelPosition="left"
        hasLabel={true}
        labelStyle={{ backgroundColor: "#ffffff", color: "#000000", fontSize: 12, fontWeight: 600 }}
        />
        
      </S_GroupBox>
      <S_Catalog
        col={7}
        row={3}
        rowSpan={1}
        label="Vəzifəsi"
        errorText={errors?.vezifeler_Esas?.[0]  }
        value={vezifeler_EsasItem ? [vezifeler_EsasItem] : []}
        onChange={(val: any) => {
          const item = Array.isArray(val) ? val[0] : val;
          setVezifeler_EsasItem(item ?? null);
          onChange({ ...values, vezifeler_EsasId: item?.id ?? '' });
        }}
        labelColSpan={2}
        inputColSpan={4}
        labelPosition="left"
        hasLabel={true}
        labelStyle={{ backgroundColor: "#ffffff", color: "#000000", fontSize: 12, fontWeight: 600 }}
        selectedId={ values?.vezifeler_EsasId }
        showMoreColumns={vezifeler_EsasCatalogColumns}
        getLabel={(item: any) => item.label}
        getRowId={(item: any) => item.id}
        remote={{
          columns: vezifeler_EsasCatalogColumns,
          fetcher: (payload, fieldList) => vezifeler_EsasService.get(payload, fieldList),
          mapItems: (response) => {
            const items = response?.data?.items ?? [];
            return items.map((item: any) => ({
              id: item.id,
              label: item.adi,
              adi: item.adi,

            }));
          },
          mapTotalCount: (response) => response?.data?.totalCount,
          enabled: true,
          deps : [payload],
          payload : payload,
        }}
      />
      <S_Textbox
        col={7}
        row={4}
        rowSpan={1}
        label="Çap üçün vəzifə təsviri"
        errorText={errors?.capucunvezifetesviri?.[0]  }
        value={values?.capucunvezifetesviri || ''}
        onChange={(val: any) => handleFieldChange('capucunvezifetesviri', val)}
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
        col={7}
        row={5}
        rowSpan={1}
        label="İş adı"
        errorText={errors?.isadi?.[0]  }
        value={values?.isadi || ''}
        onChange={(val: any) => handleFieldChange('isadi', val)}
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
        col={7}
        row={2}
        rowSpan={1}
        label="Ştat cədvəli üzrə vəzifə"
        errorText={errors?.statcedveliuzrevezife?.[0]  }
        value={values?.statcedveliuzrevezife || ''}
        onChange={(val: any) => handleFieldChange('statcedveliuzrevezife', val)}
        labelColSpan={2}
        inputColSpan={4}
        labelPosition="left"
        hasLabel={true}
        labelStyle={{ backgroundColor: "#ffffff", color: "#000000", fontSize: 12, fontWeight: 600 }}
        inputTextStyle={{ color: "#000000", fontSize: 12, fontWeight: 600 }}
        placeholder="Catalog olacaq"
        placeholderStyle={{ color: "#b2b2b2", fontSize: 12, fontWeight: 600 }}
        descriptionStyle={{ color: "#000000", fontSize: 12, fontWeight: 600 }}
        backgroundColor="#ffffff"
      />
 
    </div>
  );
});

export default ImzahuququolanSexsler_EsasTab;