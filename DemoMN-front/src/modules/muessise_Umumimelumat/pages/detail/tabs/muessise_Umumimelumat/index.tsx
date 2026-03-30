import { S_Textbox, S_Catalog, S_GroupBox, S_NumberBox, S_Textarea } from '@/ui'
import React, { forwardRef,useState } from 'react'
import styles from '@/app/main.module.css'
import { TabRef } from '@/modules/muessise_Umumimelumat/types/tab-ref'
import { useTableRequestPayload } from '@/shared/hooks/useTableRequestPayload'
import { novService } from '@/modules/nov/services/Nov.service'



interface Muessise_UmumimelumatTabProps {
  values: {
    nomre: string;
kod: string;
basmuessise: string;
textBox: string;
fizikisexs: string;
adlari_Adi: string;
adlari_Qisaadi: string;
adlari_Tamadi: string;
adlari_Isadi: string;
adlari_Ardicilliq: number;
adlari_Serh: string;
vOEN: string;
prefiks: string;
xIUXOninadi: string;
xNKninadi: string;
baskreditserencamcisininadi: string;
baskreditserencamcisinininzibatikodu: string;
qeydiyyattarixi: string;
xNKninkodu: string;

  };
  onChange: (vals: any) => void;
  errors: Record<string, string[]>;
}

const Muessise_UmumimelumatTab = forwardRef<TabRef, Muessise_UmumimelumatTabProps>(({ values, onChange, errors }, ref) => {

 const [novItem, setNovItem] = useState<any | null>(null);
    
    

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


const novCatalogColumns = [
 { accessorKey: 'id', header: 'Id', filterVariant: 'text', placeholder: 'Id' },
 { accessorKey: 'value', header: 'Value', filterVariant: 'text', placeholder: 'Value' },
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
        label="Baş müəssisə"
        errorText={errors?.basmuessise?.[0]  }
        value={values?.basmuessise || ''}
        onChange={(val: any) => handleFieldChange('basmuessise', val)}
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
        label="Növü"
        errorText={errors?.nov?.[0]  }
        value={novItem ? [novItem] : []}
        onChange={(val: any) => {
          const item = Array.isArray(val) ? val[0] : val;
          setNovItem(item ?? null);
          onChange({ ...values, novId: item?.id ?? '' });
        }}
        labelColSpan={1}
        inputColSpan={5}
        labelPosition="left"
        hasLabel={true}
        labelStyle={{ backgroundColor: "#ffffff", color: "#000000", fontSize: 12, fontWeight: 600 }}
        selectedId={ values?.novId }
        showMoreColumns={novCatalogColumns}
        getLabel={(item: any) => item.label}
        getRowId={(item: any) => item.id}
        remote={{
          columns: novCatalogColumns,
          fetcher: (payload, fieldList) => novService.get(payload, fieldList),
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
        col={7}
        row={2}
        rowSpan={1}
        label="TextBox"
        errorText={errors?.textBox?.[0]  }
        value={values?.textBox || ''}
        onChange={(val: any) => handleFieldChange('textBox', val)}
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
        row={3}
        rowSpan={1}
        label="Fiziki şəxs"
        errorText={errors?.fizikisexs?.[0]  }
        value={values?.fizikisexs || ''}
        onChange={(val: any) => handleFieldChange('fizikisexs', val)}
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
      <S_GroupBox
        col={1}
        row={4}
        colSpan={6}
        rowSpan={8}
        label="Field"
        title="Adları"
        titleColor="#000000"
        backgroundColor="#ffffff"
      >
        <S_Textbox
        col={1}
        row={2}
        rowSpan={1}
        label="Adı"
        errorText={errors?.adlari_Adi?.[0]  }
        value={values?.adlari_Adi || ''}
        onChange={(val: any) => handleFieldChange('adlari_Adi', val)}
        labelColSpan={1}
        inputColSpan={5}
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
        label="Qısa adı"
        errorText={errors?.adlari_Qisaadi?.[0]  }
        value={values?.adlari_Qisaadi || ''}
        onChange={(val: any) => handleFieldChange('adlari_Qisaadi', val)}
        labelColSpan={1}
        inputColSpan={5}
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
        row={4}
        rowSpan={1}
        label="Tam adı"
        errorText={errors?.adlari_Tamadi?.[0]  }
        value={values?.adlari_Tamadi || ''}
        onChange={(val: any) => handleFieldChange('adlari_Tamadi', val)}
        labelColSpan={1}
        inputColSpan={5}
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
        row={5}
        rowSpan={1}
        label="İş adı"
        errorText={errors?.adlari_Isadi?.[0]  }
        value={values?.adlari_Isadi || ''}
        onChange={(val: any) => handleFieldChange('adlari_Isadi', val)}
        labelColSpan={1}
        inputColSpan={5}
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
        row={6}
        rowSpan={1}
        label="Ardıcıllıq"
        errorText={errors?.adlari_Ardicilliq?.[0]  }
        value={values?.adlari_Ardicilliq || 0}
        onNumberChange={(val: any) => {
        const backendVal = val ? val.toString().replace(/ /g, '').replace(',', '.') : '';
        handleFieldChange('adlari_Ardicilliq', backendVal);
        }}
        labelColSpan={1}
        inputColSpan={5}
        labelPosition="left"
        hasLabel={true}
        labelStyle={{ backgroundColor: "#ffffff", color: "#000000", fontSize: 12, fontWeight: 600 }}
        inputTextStyle={{ color: "#000000", fontSize: 12, fontWeight: 600 }}
        placeholderStyle={{ color: "#b2b2b2", fontSize: 12, fontWeight: 600 }}
        descriptionStyle={{ color: "#000000", fontSize: 12, fontWeight: 600 }}
        useGrouping={true}
        backgroundColor="#ffffff"
        numberType="decimal"
        />
        <S_Textarea
        col={1}
        row={7}
        rowSpan={2}
        label="Şərh"
        errorText={errors?.adlari_Serh?.[0]  }
        value={values?.adlari_Serh || ''}
        onChange={(val: any) => handleFieldChange('adlari_Serh', val)}
        labelColSpan={1}
        inputColSpan={5}
        labelPosition="left"
        hasLabel={true}
        labelStyle={{ backgroundColor: "#ffffff", color: "#000000", fontSize: 12, fontWeight: 600 }}
        inputTextStyle={{ color: "#000000", fontSize: 12, fontWeight: 600 }}
        placeholderStyle={{ color: "#b2b2b2", fontSize: 12, fontWeight: 600 }}
        descriptionStyle={{ color: "#000000", fontSize: 12, fontWeight: 600 }}
        backgroundColor="#ffffff"
        />
        
      </S_GroupBox>
      <S_Textbox
        col={7}
        row={5}
        rowSpan={1}
        label="VÖEN"
        errorText={errors?.vOEN?.[0]  }
        value={values?.vOEN || ''}
        onChange={(val: any) => handleFieldChange('vOEN', val)}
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
        row={6}
        rowSpan={1}
        label="Prefiks"
        errorText={errors?.prefiks?.[0]  }
        value={values?.prefiks || ''}
        onChange={(val: any) => handleFieldChange('prefiks', val)}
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
        row={7}
        rowSpan={1}
        label="Xİ,UXO-nın adı"
        errorText={errors?.xIUXOninadi?.[0]  }
        value={values?.xIUXOninadi || ''}
        onChange={(val: any) => handleFieldChange('xIUXOninadi', val)}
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
        row={8}
        rowSpan={1}
        label="XNK-nın adı"
        errorText={errors?.xNKninadi?.[0]  }
        value={values?.xNKninadi || ''}
        onChange={(val: any) => handleFieldChange('xNKninadi', val)}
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
        row={10}
        rowSpan={1}
        label="Baş kredit sərəncamçısının adı"
        errorText={errors?.baskreditserencamcisininadi?.[0]  }
        value={values?.baskreditserencamcisininadi || ''}
        onChange={(val: any) => handleFieldChange('baskreditserencamcisininadi', val)}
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
        row={11}
        rowSpan={1}
        label="Baş kredit sərəncamçısının inzibati kodu"
        errorText={errors?.baskreditserencamcisinininzibatikodu?.[0]  }
        value={values?.baskreditserencamcisinininzibatikodu || ''}
        onChange={(val: any) => handleFieldChange('baskreditserencamcisinininzibatikodu', val)}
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
        row={12}
        rowSpan={1}
        label="Qeydiyyat tarixi"
        errorText={errors?.qeydiyyattarixi?.[0]  }
        value={values?.qeydiyyattarixi || ''}
        onChange={(val: any) => handleFieldChange('qeydiyyattarixi', val)}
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
        row={9}
        rowSpan={1}
        label="XNK-nın kodu"
        errorText={errors?.xNKninkodu?.[0]  }
        value={values?.xNKninkodu || ''}
        onChange={(val: any) => handleFieldChange('xNKninkodu', val)}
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

export default Muessise_UmumimelumatTab;