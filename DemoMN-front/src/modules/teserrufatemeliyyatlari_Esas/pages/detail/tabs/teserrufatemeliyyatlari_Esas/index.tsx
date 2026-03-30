import { S_Textbox, S_Catalog, S_GroupBox, S_Checkbox, S_Info } from '@/ui'
import React, { forwardRef,useState } from 'react'
import styles from '@/app/main.module.css'
import { TabRef } from '@/modules/teserrufatemeliyyatlari_Esas/types/tab-ref'
import { useTableRequestPayload } from '@/shared/hooks/useTableRequestPayload'
import { tesnifatkodununkateqoriyasi_Service } from '@/modules/tesnifatkodununkateqoriyasi_/services/Tesnifatkodununkateqoriyasi_.service'
import { melumatMenbeyiService } from '@/modules/melumatMenbeyi/services/MelumatMenbeyi.service'
import { medaxilService } from '@/modules/medaxil/services/Medaxil.service'
import { mexaricService } from '@/modules/mexaric/services/Mexaric.service'



interface Teserrufatemeliyyatlari_EsasTabProps {
  values: {
    adi: string;
tamadi: string;
teserrufatemeliyyatlari: string;
istifadeet_Budcelesmede: boolean;
istifadeet_Beynelxalqucotda: boolean;
istifadeet_Secimucun: boolean;
istifadeet_Senedlerreyestrinde: boolean;
istifadeet_Girismehdudiyyetleriucun: boolean;

  };
  onChange: (vals: any) => void;
  errors: Record<string, string[]>;
}

const Teserrufatemeliyyatlari_EsasTab = forwardRef<TabRef, Teserrufatemeliyyatlari_EsasTabProps>(({ values, onChange, errors }, ref) => {

 const [tesnifatkodununkateqoriyasi_Item, setTesnifatkodununkateqoriyasi_Item] = useState<any | null>(null);
 const [melumatMenbeyiItem, setMelumatMenbeyiItem] = useState<any | null>(null);
 const [medaxilItem, setMedaxilItem] = useState<any | null>(null);
 const [mexaricItem, setMexaricItem] = useState<any | null>(null);
    
    

   const normalizedValues = {
     ...values,
     istifadeet_Budcelesmede : values?.istifadeet_Budcelesmede === true,
     istifadeet_Beynelxalqucotda : values?.istifadeet_Beynelxalqucotda === true,
     istifadeet_Secimucun : values?.istifadeet_Secimucun === true,
     istifadeet_Senedlerreyestrinde : values?.istifadeet_Senedlerreyestrinde === true,
     istifadeet_Girismehdudiyyetleriucun : values?.istifadeet_Girismehdudiyyetleriucun === true,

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


const tesnifatkodununkateqoriyasi_CatalogColumns = [
 { accessorKey: 'adi', header: 'Adi', filterVariant: 'text', placeholder: 'Adi' },
 { accessorKey: 'id', header: 'Id', filterVariant: 'text', placeholder: 'Id' },
];
const melumatMenbeyiCatalogColumns = [
 { accessorKey: 'id', header: 'Id', filterVariant: 'text', placeholder: 'Id' },
 { accessorKey: 'value', header: 'Value', filterVariant: 'text', placeholder: 'Value' },
];
const medaxilCatalogColumns = [
 { accessorKey: 'id', header: 'Id', filterVariant: 'text', placeholder: 'Id' },
 { accessorKey: 'value', header: 'Value', filterVariant: 'text', placeholder: 'Value' },
];
const mexaricCatalogColumns = [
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
        label="Tam adı"
        errorText={errors?.tamadi?.[0]  }
        value={values?.tamadi || ''}
        onChange={(val: any) => handleFieldChange('tamadi', val)}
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
        row={3}
        rowSpan={1}
        label="Təsərrüfat əməliyyatları"
        errorText={errors?.teserrufatemeliyyatlari?.[0]  }
        value={values?.teserrufatemeliyyatlari || ''}
        onChange={(val: any) => handleFieldChange('teserrufatemeliyyatlari', val)}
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
        label="Qrupa daxildir"
        errorText={errors?.tesnifatkodununkateqoriyasi_?.[0]  }
        value={tesnifatkodununkateqoriyasi_Item ? [tesnifatkodununkateqoriyasi_Item] : []}
        onChange={(val: any) => {
          const item = Array.isArray(val) ? val[0] : val;
          setTesnifatkodununkateqoriyasi_Item(item ?? null);
          onChange({ ...values, tesnifatkodununkateqoriyasi_Id: item?.id ?? '' });
        }}
        labelColSpan={2}
        inputColSpan={4}
        labelPosition="left"
        hasLabel={true}
        labelStyle={{ backgroundColor: "#ffffff", color: "#000000", fontSize: 12, fontWeight: 600 }}
        selectedId={ values?.tesnifatkodununkateqoriyasi_Id }
        showMoreColumns={tesnifatkodununkateqoriyasi_CatalogColumns}
        getLabel={(item: any) => item.label}
        getRowId={(item: any) => item.id}
        remote={{
          columns: tesnifatkodununkateqoriyasi_CatalogColumns,
          fetcher: (payload, fieldList) => tesnifatkodununkateqoriyasi_Service.get(payload, fieldList),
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
      <S_GroupBox
        col={7}
        row={6}
        colSpan={4}
        rowSpan={6}
        label="Field"
        title="İstifadə et"
        titleColor="#000000"
        backgroundColor="#ffffff"
      >
        <S_Checkbox
        col={1}
        row={2}
        colSpan={2}
        rowSpan={1}
        label="Büdcələşmədə"
        labelPosition="left"
        hasLabel={true}
        errorText={errors?.istifadeet_Budcelesmede?.[0]}
        checked={normalizedValues?.istifadeet_Budcelesmede}
        onCheckedChange={(val: any) => handleFieldChange('istifadeet_Budcelesmede', val.checked === true)}
        labelStyle={{ backgroundColor: "#ffffff", color: "#000000", fontSize: 12, fontWeight: 600 }}
        />
        <S_Checkbox
        col={1}
        row={3}
        colSpan={2}
        rowSpan={1}
        label="Beynəlxalq uçotda"
        labelPosition="left"
        hasLabel={true}
        errorText={errors?.istifadeet_Beynelxalqucotda?.[0]}
        checked={normalizedValues?.istifadeet_Beynelxalqucotda}
        onCheckedChange={(val: any) => handleFieldChange('istifadeet_Beynelxalqucotda', val.checked === true)}
        labelStyle={{ backgroundColor: "#ffffff", color: "#000000", fontSize: 12, fontWeight: 600 }}
        />
        <S_Checkbox
        col={1}
        row={4}
        colSpan={2}
        rowSpan={1}
        label="Seçim üçün"
        labelPosition="left"
        hasLabel={true}
        errorText={errors?.istifadeet_Secimucun?.[0]}
        checked={normalizedValues?.istifadeet_Secimucun}
        onCheckedChange={(val: any) => handleFieldChange('istifadeet_Secimucun', val.checked === true)}
        labelStyle={{ backgroundColor: "#ffffff", color: "#000000", fontSize: 12, fontWeight: 600 }}
        />
        <S_Checkbox
        col={1}
        row={5}
        colSpan={2}
        rowSpan={1}
        label="Sənədlər reyestrində"
        labelPosition="left"
        hasLabel={true}
        errorText={errors?.istifadeet_Senedlerreyestrinde?.[0]}
        checked={normalizedValues?.istifadeet_Senedlerreyestrinde}
        onCheckedChange={(val: any) => handleFieldChange('istifadeet_Senedlerreyestrinde', val.checked === true)}
        labelStyle={{ backgroundColor: "#ffffff", color: "#000000", fontSize: 12, fontWeight: 600 }}
        />
        <S_Checkbox
        col={1}
        row={6}
        colSpan={2}
        rowSpan={1}
        label="Giriş məhdudiyyətləri üçün"
        labelPosition="left"
        hasLabel={true}
        errorText={errors?.istifadeet_Girismehdudiyyetleriucun?.[0]}
        checked={normalizedValues?.istifadeet_Girismehdudiyyetleriucun}
        onCheckedChange={(val: any) => handleFieldChange('istifadeet_Girismehdudiyyetleriucun', val.checked === true)}
        labelStyle={{ backgroundColor: "#ffffff", color: "#000000", fontSize: 12, fontWeight: 600 }}
        />
        
      </S_GroupBox>
      <S_Info
        col={1}
        row={7}
        colSpan={6}
        rowSpan={2}
        label="Əməliyyatın operativ uçotda əks olunması haqqında məlumatları almağa imkan yaradır"
        text="Əməliyyatın operativ uçotda əks olunması haqqında məlumatları almağa imkan yaradır"
        labelColSpan={1}
        labelPosition="left"
        hasLabel={true}
        labelStyle={{ backgroundColor: "#ffffff", color: "#000000", fontSize: 12, fontWeight: 600 }}
        backgroundColor="#ffffff"
        hasCheckbox={false}
        labelGap={0}
      />
      <S_Catalog
        col={1}
        row={6}
        rowSpan={1}
        label="Məlumat mənbəyi"
        errorText={errors?.melumatMenbeyi?.[0]  }
        value={melumatMenbeyiItem ? [melumatMenbeyiItem] : []}
        onChange={(val: any) => {
          const item = Array.isArray(val) ? val[0] : val;
          setMelumatMenbeyiItem(item ?? null);
          onChange({ ...values, melumatMenbeyiId: item?.id ?? '' });
        }}
        labelColSpan={2}
        inputColSpan={4}
        labelPosition="left"
        hasLabel={true}
        labelStyle={{ backgroundColor: "#ffffff", color: "#000000", fontSize: 12, fontWeight: 600 }}
        selectedId={ values?.melumatMenbeyiId }
        showMoreColumns={melumatMenbeyiCatalogColumns}
        getLabel={(item: any) => item.label}
        getRowId={(item: any) => item.id}
        remote={{
          columns: melumatMenbeyiCatalogColumns,
          fetcher: (payload, fieldList) => melumatMenbeyiService.get(payload, fieldList),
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
      <S_Catalog
        col={1}
        row={9}
        rowSpan={1}
        label="Mədaxil"
        errorText={errors?.medaxil?.[0]  }
        value={medaxilItem ? [medaxilItem] : []}
        onChange={(val: any) => {
          const item = Array.isArray(val) ? val[0] : val;
          setMedaxilItem(item ?? null);
          onChange({ ...values, medaxilId: item?.id ?? '' });
        }}
        labelColSpan={2}
        inputColSpan={4}
        labelPosition="left"
        hasLabel={true}
        labelStyle={{ backgroundColor: "#ffffff", color: "#000000", fontSize: 12, fontWeight: 600 }}
        selectedId={ values?.medaxilId }
        showMoreColumns={medaxilCatalogColumns}
        getLabel={(item: any) => item.label}
        getRowId={(item: any) => item.id}
        remote={{
          columns: medaxilCatalogColumns,
          fetcher: (payload, fieldList) => medaxilService.get(payload, fieldList),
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
      <S_Info
        col={1}
        row={10}
        colSpan={6}
        rowSpan={2}
        label="Operativ uçotda əməliyyatın əks olunması zamanı əsasında mədaxil formalaşan məlumat növlərini müəyyən edir"
        text="Operativ uçotda əməliyyatın əks olunması zamanı əsasında mədaxil formalaşan məlumat növlərini müəyyən edir"
        labelColSpan={1}
        labelPosition="left"
        hasLabel={true}
        labelStyle={{ backgroundColor: "#ffffff", color: "#000000", fontSize: 12, fontWeight: 600 }}
        backgroundColor="#ffffff"
        hasCheckbox={false}
        labelGap={0}
      />
      <S_Catalog
        col={1}
        row={12}
        rowSpan={1}
        label="Məxaric"
        errorText={errors?.mexaric?.[0]  }
        value={mexaricItem ? [mexaricItem] : []}
        onChange={(val: any) => {
          const item = Array.isArray(val) ? val[0] : val;
          setMexaricItem(item ?? null);
          onChange({ ...values, mexaricId: item?.id ?? '' });
        }}
        labelColSpan={2}
        inputColSpan={4}
        labelPosition="left"
        hasLabel={true}
        labelStyle={{ backgroundColor: "#ffffff", color: "#000000", fontSize: 12, fontWeight: 600 }}
        selectedId={ values?.mexaricId }
        showMoreColumns={mexaricCatalogColumns}
        getLabel={(item: any) => item.label}
        getRowId={(item: any) => item.id}
        remote={{
          columns: mexaricCatalogColumns,
          fetcher: (payload, fieldList) => mexaricService.get(payload, fieldList),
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
      <S_Info
        col={1}
        row={13}
        colSpan={6}
        rowSpan={2}
        label="Operativ uçotda əməliyyatın əks olunması zamanı əsasında məxaric formalaşan məlumat növlərini müəyyən edir"
        text="Operativ uçotda əməliyyatın əks olunması zamanı əsasında məxaric formalaşan məlumat növlərini müəyyən edir"
        labelColSpan={1}
        inputColSpan={1}
        labelPosition="left"
        hasLabel={true}
        labelStyle={{ backgroundColor: "#ffffff", color: "#000000", fontSize: 12, fontWeight: 600 }}
        backgroundColor="#ffffff"
        hasCheckbox={false}
        labelGap={0}
      />
 
    </div>
  );
});

export default Teserrufatemeliyyatlari_EsasTab;