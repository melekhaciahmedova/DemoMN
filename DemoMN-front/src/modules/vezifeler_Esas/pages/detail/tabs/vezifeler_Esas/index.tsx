import { S_Textbox, S_NumberBox, S_Checkbox, S_DatePicker, S_GroupBox, S_Catalog } from '@/ui'
import React, { forwardRef,useState } from 'react'
import styles from '@/app/main.module.css'
import { TabRef } from '@/modules/vezifeler_Esas/types/tab-ref'
import { useTableRequestPayload } from '@/shared/hooks/useTableRequestPayload'
import { herbiUcotKateqoriyasiService } from '@/modules/herbiUcotKateqoriyasi/services/HerbiUcotKateqoriyasi.service'



interface Vezifeler_EsasTabProps {
  values: {
    adi: string;
qisaadi: string;
ardicilliq: number;
vezifestatcedvelinedaxiledilib: boolean;
vezifestatcedvelindencixarilibvebutarixdenistifadeedilmir: boolean;
zereregoreelavehaqq_Zereregoreelavehaqqodenilir: boolean;
zereregoreelavehaqq_Emsal: number;

  };
  onChange: (vals: any) => void;
  errors: Record<string, string[]>;
}

const Vezifeler_EsasTab = forwardRef<TabRef, Vezifeler_EsasTabProps>(({ values, onChange, errors }, ref) => {

 const [herbiUcotKateqoriyasiItem, setHerbiUcotKateqoriyasiItem] = useState<any | null>(null);
    
    

   const normalizedValues = {
     ...values,
     vezifestatcedvelinedaxiledilib : values?.vezifestatcedvelinedaxiledilib === true,
     vezifestatcedvelindencixarilibvebutarixdenistifadeedilmir : values?.vezifestatcedvelindencixarilibvebutarixdenistifadeedilmir === true,
     zereregoreelavehaqq_Zereregoreelavehaqqodenilir : values?.zereregoreelavehaqq_Zereregoreelavehaqqodenilir === true,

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


const herbiUcotKateqoriyasiCatalogColumns = [
 { accessorKey: 'id', header: 'Id', filterVariant: 'text', placeholder: 'Id' },
 { accessorKey: 'value', header: 'Value', filterVariant: 'text', placeholder: 'Value' },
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
        labelColSpan={1}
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
        label="Qısa adı"
        errorText={errors?.qisaadi?.[0]  }
        value={values?.qisaadi || ''}
        onChange={(val: any) => handleFieldChange('qisaadi', val)}
        labelColSpan={1}
        inputColSpan={4}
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
        row={3}
        rowSpan={1}
        label="Ardıcıllıq"
        errorText={errors?.ardicilliq?.[0]  }
        value={values?.ardicilliq || 0}
        onNumberChange={(val: any) => {
         const backendVal = val ? val.toString().replace(/ /g, '').replace(',', '.') : '';
         handleFieldChange('ardicilliq', backendVal);
        }}
        labelColSpan={1}
        inputColSpan={4}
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
      <S_Checkbox
        col={1}
        row={4}
        colSpan={2}
        rowSpan={1}
        label="Vəzifə ştat cədvəlinə daxil edilib"
        labelColSpan={1}
        inputColSpan={1}
        labelPosition="left"
        hasLabel={true}
        errorText={errors?.vezifestatcedvelinedaxiledilib?.[0]}
        checked={normalizedValues?.vezifestatcedvelinedaxiledilib}
        onCheckedChange={(val: any) => handleFieldChange('vezifestatcedvelinedaxiledilib', val.checked === true)}
        labelStyle={{ backgroundColor: "#ffffff", color: "#000000", fontSize: 12, fontWeight: 600 }}
      />
      <S_Checkbox
        col={1}
        row={5}
        colSpan={2}
        rowSpan={1}
        label="Vəzifə ştat cədvəlindən çıxarılıb və bu tarixdən istifadə edilmir"
        labelColSpan={1}
        inputColSpan={1}
        labelPosition="left"
        hasLabel={true}
        errorText={errors?.vezifestatcedvelindencixarilibvebutarixdenistifadeedilmir?.[0]}
        checked={normalizedValues?.vezifestatcedvelindencixarilibvebutarixdenistifadeedilmir}
        onCheckedChange={(val: any) => handleFieldChange('vezifestatcedvelindencixarilibvebutarixdenistifadeedilmir', val.checked === true)}
        labelStyle={{ backgroundColor: "#ffffff", color: "#000000", fontSize: 12, fontWeight: 600 }}
      />
      <S_DatePicker
        col={3}
        row={4}
        rowSpan={1}
        label="Tarix"
        error={errors?.tarix?.[0]  }
        value={values?.tarix || null}
        onChange={(val: any) => handleFieldChange('tarix', val)}
        labelColSpan={1}
        inputColSpan={2}
        labelPosition="left"
        hasLabel={true}
        labelStyle={{ backgroundColor: "#ffffff", color: "#000000", fontSize: 12, fontWeight: 600 }}
      />
      <S_DatePicker
        col={3}
        row={5}
        rowSpan={1}
        label="Tarix_"
        error={errors?.tarix_?.[0]  }
        value={values?.tarix_ || null}
        onChange={(val: any) => handleFieldChange('tarix_', val)}
        labelColSpan={1}
        inputColSpan={2}
        labelPosition="left"
        hasLabel={true}
        labelStyle={{ backgroundColor: "#ffffff", color: "#000000", fontSize: 12, fontWeight: 600 }}
      />
      <S_GroupBox
        col={7}
        row={1}
        colSpan={6}
        rowSpan={2}
        label="Field"
        title="Zərərə görə əlavə haqq"
        titleColor="#000000"
        backgroundColor="#ffffff"
      >
        <S_Checkbox
        col={1}
        row={2}
        colSpan={1}
        rowSpan={1}
        label="Zərərə görə əlavə haqq ödənilir"
        labelColSpan={1}
        inputColSpan={1}
        labelPosition="left"
        hasLabel={true}
        errorText={errors?.zereregoreelavehaqq_Zereregoreelavehaqqodenilir?.[0]}
        checked={normalizedValues?.zereregoreelavehaqq_Zereregoreelavehaqqodenilir}
        onCheckedChange={(val: any) => handleFieldChange('zereregoreelavehaqq_Zereregoreelavehaqqodenilir', val.checked === true)}
        labelStyle={{ backgroundColor: "#ffffff", color: "#000000", fontSize: 12, fontWeight: 600 }}
        />
        <S_NumberBox
        col={4}
        row={2}
        rowSpan={1}
        label="Əmsal"
        errorText={errors?.zereregoreelavehaqq_Emsal?.[0]  }
        value={values?.zereregoreelavehaqq_Emsal || 0}
        onNumberChange={(val: any) => {
        const backendVal = val ? val.toString().replace(/ /g, '').replace(',', '.') : '';
        handleFieldChange('zereregoreelavehaqq_Emsal', backendVal);
        }}
        labelColSpan={1}
        inputColSpan={2}
        labelPosition="left"
        hasLabel={true}
        labelStyle={{ backgroundColor: "#ffffff", color: "#000000", fontSize: 12, fontWeight: 600 }}
        inputTextStyle={{ color: "#000000", fontSize: 12, fontWeight: 600 }}
        placeholder="6%"
        placeholderStyle={{ color: "#b2b2b2", fontSize: 12, fontWeight: 600 }}
        descriptionStyle={{ color: "#000000", fontSize: 12, fontWeight: 600 }}
        useGrouping={true}
        backgroundColor="#ffffff"
        numberType="decimal"
        />
        
      </S_GroupBox>
      <S_Catalog
        col={7}
        row={4}
        rowSpan={1}
        label="Hərbi xidmət uçotu kateqoriyası"
        errorText={errors?.herbiUcotKateqoriyasi?.[0]  }
        value={herbiUcotKateqoriyasiItem ? [herbiUcotKateqoriyasiItem] : []}
        onChange={(val: any) => {
          const item = Array.isArray(val) ? val[0] : val;
          setHerbiUcotKateqoriyasiItem(item ?? null);
          onChange({ ...values, herbiUcotKateqoriyasiId: item?.id ?? '' });
        }}
        labelColSpan={2}
        inputColSpan={4}
        labelPosition="left"
        hasLabel={true}
        labelStyle={{ backgroundColor: "#ffffff", color: "#000000", fontSize: 12, fontWeight: 600 }}
        selectedId={ values?.herbiUcotKateqoriyasiId }
        showMoreColumns={herbiUcotKateqoriyasiCatalogColumns}
        getLabel={(item: any) => item.label}
        getRowId={(item: any) => item.id}
        remote={{
          columns: herbiUcotKateqoriyasiCatalogColumns,
          fetcher: (payload, fieldList) => herbiUcotKateqoriyasiService.get(payload, fieldList),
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
 
    </div>
  );
});

export default Vezifeler_EsasTab;