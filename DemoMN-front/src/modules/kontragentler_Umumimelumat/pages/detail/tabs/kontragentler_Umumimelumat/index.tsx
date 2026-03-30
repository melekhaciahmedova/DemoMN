import { S_Catalog, S_Textbox, S_DatePicker, S_Textarea, S_Checkbox } from '@/ui'
import React, { forwardRef,useState } from 'react'
import styles from '@/app/main.module.css'
import { TabRef } from '@/modules/kontragentler_Umumimelumat/types/tab-ref'
import { useTableRequestPayload } from '@/shared/hooks/useTableRequestPayload'
import { kontragentinNovuService } from '@/modules/kontragentinNovu/services/KontragentinNovu.service'
import { cinsService } from '@/modules/cins/services/Cins.service'



interface Kontragentler_UmumimelumatTabProps {
  values: {
    kodu: string;
qishuqadi: string;
esasmenecer: string;
seher: string;
vOEN: string;
aSK: string;
mTUTuzrekod: string;
techizatci: boolean;
musteri: boolean;
sairmunasibetler: boolean;
rabiteprovayderi: boolean;
eDVteqdimedir: boolean;

  };
  onChange: (vals: any) => void;
  errors: Record<string, string[]>;
}

const Kontragentler_UmumimelumatTab = forwardRef<TabRef, Kontragentler_UmumimelumatTabProps>(({ values, onChange, errors }, ref) => {

 const [kontragentinNovuItem, setKontragentinNovuItem] = useState<any | null>(null);
 const [cinsItem, setCinsItem] = useState<any | null>(null);
    
    

   const normalizedValues = {
     ...values,
     techizatci : values?.techizatci === true,
     musteri : values?.musteri === true,
     sairmunasibetler : values?.sairmunasibetler === true,
     rabiteprovayderi : values?.rabiteprovayderi === true,
     eDVteqdimedir : values?.eDVteqdimedir === true,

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


const kontragentinNovuCatalogColumns = [
 { accessorKey: 'id', header: 'Id', filterVariant: 'text', placeholder: 'Id' },
 { accessorKey: 'value', header: 'Value', filterVariant: 'text', placeholder: 'Value' },
];
const cinsCatalogColumns = [
 { accessorKey: 'id', header: 'ID', filterVariant: 'text', placeholder: 'ID' },
];


  return (
    <div className={styles.wrapper}>
      <S_Catalog
        col={1}
        row={1}
        rowSpan={1}
        label="Kontragentin növü"
        errorText={errors?.kontragentinNovu?.[0]  }
        value={kontragentinNovuItem ? [kontragentinNovuItem] : []}
        onChange={(val: any) => {
          const item = Array.isArray(val) ? val[0] : val;
          setKontragentinNovuItem(item ?? null);
          onChange({ ...values, kontragentinNovuId: item?.id ?? '' });
        }}
        labelColSpan={1}
        inputColSpan={6}
        labelPosition="left"
        hasLabel={true}
        labelStyle={{ backgroundColor: "#ffffff", color: "#000000", fontSize: 12, fontWeight: 600 }}
        selectedId={ values?.kontragentinNovuId }
        showMoreColumns={kontragentinNovuCatalogColumns}
        getLabel={(item: any) => item.label}
        getRowId={(item: any) => item.id}
        remote={{
          columns: kontragentinNovuCatalogColumns,
          fetcher: (payload, fieldList) => kontragentinNovuService.get(payload, fieldList),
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
        row={2}
        rowSpan={1}
        label="Kodu"
        errorText={errors?.kodu?.[0]  }
        value={values?.kodu || ''}
        onChange={(val: any) => handleFieldChange('kodu', val)}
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
      <S_DatePicker
        col={4}
        row={2}
        rowSpan={1}
        label="Qeydiyyat tarixi"
        error={errors?.qeydiyyattarixi?.[0]  }
        value={values?.qeydiyyattarixi || null}
        onChange={(val: any) => handleFieldChange('qeydiyyattarixi', val)}
        labelColSpan={1}
        inputColSpan={3}
        labelPosition="left"
        hasLabel={true}
        labelStyle={{ backgroundColor: "#ffffff", color: "#000000", fontSize: 12, fontWeight: 600 }}
      />
      <S_Textbox
        col={1}
        row={3}
        rowSpan={1}
        label="Qıs.hüq.adı"
        errorText={errors?.qishuqadi?.[0]  }
        value={values?.qishuqadi || ''}
        onChange={(val: any) => handleFieldChange('qishuqadi', val)}
        labelColSpan={1}
        inputColSpan={6}
        labelPosition="left"
        hasLabel={true}
        labelStyle={{ backgroundColor: "#ffffff", color: "#000000", fontSize: 12, fontWeight: 600 }}
        inputTextStyle={{ color: "#000000", fontSize: 12, fontWeight: 600 }}
        placeholderStyle={{ color: "#b2b2b2", fontSize: 12, fontWeight: 600 }}
        descriptionStyle={{ color: "#000000", fontSize: 12, fontWeight: 600 }}
        backgroundColor="#ffffff"
      />
      <S_DatePicker
        col={1}
        row={4}
        rowSpan={1}
        label="Təvəllüdü"
        error={errors?.tevelludu?.[0]  }
        value={values?.tevelludu || null}
        onChange={(val: any) => handleFieldChange('tevelludu', val)}
        labelColSpan={1}
        inputColSpan={2}
        labelPosition="left"
        hasLabel={true}
        labelStyle={{ backgroundColor: "#ffffff", color: "#000000", fontSize: 12, fontWeight: 600 }}
      />
      <S_Catalog
        col={4}
        row={4}
        rowSpan={1}
        label="Cinsi"
        errorText={errors?.cins?.[0]  }
        value={cinsItem ? [cinsItem] : []}
        onChange={(val: any) => {
          const item = Array.isArray(val) ? val[0] : val;
          setCinsItem(item ?? null);
          onChange({ ...values, cinsId: item?.id ?? '' });
        }}
        labelColSpan={1}
        inputColSpan={3}
        labelPosition="left"
        hasLabel={true}
        labelStyle={{ backgroundColor: "#ffffff", color: "#000000", fontSize: 12, fontWeight: 600 }}
        selectedId={ values?.cinsId }
        showMoreColumns={cinsCatalogColumns}
        getLabel={(item: any) => item.label}
        getRowId={(item: any) => item.id}
        remote={{
          columns: cinsCatalogColumns,
          fetcher: (payload, fieldList) => cinsService.get(payload, fieldList),
          mapItems: (response) => {
            const items = response?.data?.items ?? [];
            return items.map((item: any) => ({
              id: item.id,
              label: ,
              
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
        label="Əsas menecer"
        errorText={errors?.esasmenecer?.[0]  }
        value={values?.esasmenecer || ''}
        onChange={(val: any) => handleFieldChange('esasmenecer', val)}
        labelColSpan={1}
        inputColSpan={6}
        labelPosition="left"
        hasLabel={true}
        labelStyle={{ backgroundColor: "#ffffff", color: "#000000", fontSize: 12, fontWeight: 600 }}
        inputTextStyle={{ color: "#000000", fontSize: 12, fontWeight: 600 }}
        placeholderStyle={{ color: "#b2b2b2", fontSize: 12, fontWeight: 600 }}
        descriptionStyle={{ color: "#000000", fontSize: 12, fontWeight: 600 }}
        backgroundColor="#ffffff"
      />
      <S_Textarea
        col={1}
        row={7}
        rowSpan={2}
        label="Şəhər"
        errorText={errors?.seher?.[0]  }
        value={values?.seher || ''}
        onChange={(val: any) => handleFieldChange('seher', val)}
        labelColSpan={1}
        inputColSpan={6}
        labelPosition="left"
        hasLabel={true}
        labelStyle={{ backgroundColor: "#ffffff", color: "#000000", fontSize: 12, fontWeight: 600 }}
        inputTextStyle={{ color: "#000000", fontSize: 12, fontWeight: 600 }}
        placeholderStyle={{ color: "#b2b2b2", fontSize: 12, fontWeight: 600 }}
        descriptionStyle={{ color: "#000000", fontSize: 12, fontWeight: 600 }}
        backgroundColor="#ffffff"
      />
      <S_Textbox
        col={8}
        row={1}
        rowSpan={1}
        label="VÖEN"
        errorText={errors?.vOEN?.[0]  }
        value={values?.vOEN || ''}
        onChange={(val: any) => handleFieldChange('vOEN', val)}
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
        col={8}
        row={2}
        rowSpan={1}
        label="ASK"
        errorText={errors?.aSK?.[0]  }
        value={values?.aSK || ''}
        onChange={(val: any) => handleFieldChange('aSK', val)}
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
        col={8}
        row={3}
        rowSpan={1}
        label="MTÜT üzrə kod"
        errorText={errors?.mTUTuzrekod?.[0]  }
        value={values?.mTUTuzrekod || ''}
        onChange={(val: any) => handleFieldChange('mTUTuzrekod', val)}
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
      <S_Checkbox
        col={8}
        row={4}
        colSpan={1}
        rowSpan={1}
        label="Təchizatçı"
        labelColSpan={1}
        inputColSpan={1}
        labelPosition="left"
        hasLabel={true}
        errorText={errors?.techizatci?.[0]}
        checked={normalizedValues?.techizatci}
        onCheckedChange={(val: any) => handleFieldChange('techizatci', val.checked === true)}
        labelStyle={{ backgroundColor: "#ffffff", color: "#000000", fontSize: 12, fontWeight: 600 }}
      />
      <S_Checkbox
        col={9}
        row={4}
        colSpan={1}
        rowSpan={1}
        label="Müştəri"
        labelColSpan={1}
        inputColSpan={1}
        labelPosition="left"
        hasLabel={true}
        errorText={errors?.musteri?.[0]}
        checked={normalizedValues?.musteri}
        onCheckedChange={(val: any) => handleFieldChange('musteri', val.checked === true)}
        labelStyle={{ backgroundColor: "#ffffff", color: "#000000", fontSize: 12, fontWeight: 600 }}
      />
      <S_Checkbox
        col={10}
        row={4}
        colSpan={1}
        rowSpan={1}
        label="Sair münasibətlər"
        labelColSpan={1}
        inputColSpan={1}
        labelPosition="left"
        hasLabel={true}
        errorText={errors?.sairmunasibetler?.[0]}
        checked={normalizedValues?.sairmunasibetler}
        onCheckedChange={(val: any) => handleFieldChange('sairmunasibetler', val.checked === true)}
        labelStyle={{ backgroundColor: "#ffffff", color: "#000000", fontSize: 12, fontWeight: 600 }}
      />
      <S_Checkbox
        col={11}
        row={4}
        colSpan={2}
        rowSpan={1}
        label="Rabitə provayderi"
        labelColSpan={1}
        inputColSpan={1}
        labelPosition="left"
        hasLabel={true}
        errorText={errors?.rabiteprovayderi?.[0]}
        checked={normalizedValues?.rabiteprovayderi}
        onCheckedChange={(val: any) => handleFieldChange('rabiteprovayderi', val.checked === true)}
        labelStyle={{ backgroundColor: "#ffffff", color: "#000000", fontSize: 12, fontWeight: 600 }}
      />
      <S_Checkbox
        col={8}
        row={5}
        colSpan={3}
        rowSpan={1}
        label="ƏDV təqdim edir"
        labelColSpan={1}
        inputColSpan={1}
        labelPosition="left"
        hasLabel={true}
        errorText={errors?.eDVteqdimedir?.[0]}
        checked={normalizedValues?.eDVteqdimedir}
        onCheckedChange={(val: any) => handleFieldChange('eDVteqdimedir', val.checked === true)}
        labelStyle={{ backgroundColor: "#ffffff", color: "#000000", fontSize: 12, fontWeight: 600 }}
      />
 
    </div>
  );
});

export default Kontragentler_UmumimelumatTab;