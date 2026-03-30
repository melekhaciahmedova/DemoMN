import { S_Textbox, S_Catalog, S_Label, S_RadioGroup, S_Checkbox, S_NumberBox, S_GroupBox } from '@/ui'
import React, { forwardRef,useState } from 'react'
import styles from '@/app/main.module.css'
import { TabRef } from '@/modules/bankhesablari_Esas/types/tab-ref'
import { useTableRequestPayload } from '@/shared/hooks/useTableRequestPayload'
import { muessise_TabelimuessiselerService } from '@/modules/muessise_Tabelimuessiseler/services/Muessise_Tabelimuessiseler.service'
import { hesabinNovuService } from '@/modules/hesabinNovu/services/HesabinNovu.service'
import { valyutamezenneleriService } from '@/modules/valyutamezenneleri/services/Valyutamezenneleri.service'



interface Bankhesablari_EsasTabProps {
  values: {
    adi: string;
hesabinnomresi: string;
xezinehesabkodu: string;
esashesab: boolean;
muxbirlesmedenezerealma: boolean;
odemeuzreerizelerolmadanpulvesaitlerininsilinmesineicazever: boolean;
hesabbaglidir: boolean;
odenisinicramuddetigun: number;
esas_Bankrekvizitlerinideyis: boolean;
esas_BEK: string;
esas_SWIFTBIC: string;
esas_Adi: string;
esas_Muxbirhesab: string;
esas_Seher: string;
null_Odemelerdigerbankdaacilmismuxbirhesablarvasitesileaparilir: boolean;
null_Bankrekvizitlerinideyis: boolean;
null_BEK: string;
null_SWIFTBIC: string;
null_Muxbirhesab: string;
null_Adi: string;
null_Seher: string;

  };
  onChange: (vals: any) => void;
  errors: Record<string, string[]>;
}

const Bankhesablari_EsasTab = forwardRef<TabRef, Bankhesablari_EsasTabProps>(({ values, onChange, errors }, ref) => {

 const [muessise_TabelimuessiselerItem, setMuessise_TabelimuessiselerItem] = useState<any | null>(null);
 const [hesabinNovuItem, setHesabinNovuItem] = useState<any | null>(null);
 const [valyutamezenneleriItem, setValyutamezenneleriItem] = useState<any | null>(null);
    
    

   const normalizedValues = {
     ...values,
     esashesab : values?.esashesab === true,
     muxbirlesmedenezerealma : values?.muxbirlesmedenezerealma === true,
     odemeuzreerizelerolmadanpulvesaitlerininsilinmesineicazever : values?.odemeuzreerizelerolmadanpulvesaitlerininsilinmesineicazever === true,
     hesabbaglidir : values?.hesabbaglidir === true,
     esas_Bankrekvizitlerinideyis : values?.esas_Bankrekvizitlerinideyis === true,
     null_Odemelerdigerbankdaacilmismuxbirhesablarvasitesileaparilir : values?.null_Odemelerdigerbankdaacilmismuxbirhesablarvasitesileaparilir === true,
     null_Bankrekvizitlerinideyis : values?.null_Bankrekvizitlerinideyis === true,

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
const hesabinNovuCatalogColumns = [
 { accessorKey: 'id', header: 'Id', filterVariant: 'text', placeholder: 'Id' },
 { accessorKey: 'value', header: 'Value', filterVariant: 'text', placeholder: 'Value' },
];
const valyutamezenneleriCatalogColumns = [
 { accessorKey: 'valyuta', header: 'Valyuta', filterVariant: 'text', placeholder: 'Valyuta' },
 { accessorKey: 'id', header: 'ID', filterVariant: 'text', placeholder: 'ID' },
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
        inputColSpan={5}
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
      <S_Catalog
        col={1}
        row={3}
        rowSpan={1}
        label="Hesabın növü"
        errorText={errors?.hesabinNovu?.[0]  }
        value={hesabinNovuItem ? [hesabinNovuItem] : []}
        onChange={(val: any) => {
          const item = Array.isArray(val) ? val[0] : val;
          setHesabinNovuItem(item ?? null);
          onChange({ ...values, hesabinNovuId: item?.id ?? '' });
        }}
        labelColSpan={2}
        inputColSpan={5}
        labelPosition="left"
        hasLabel={true}
        labelStyle={{ backgroundColor: "#ffffff", color: "#000000", fontSize: 12, fontWeight: 600 }}
        selectedId={ values?.hesabinNovuId }
        showMoreColumns={hesabinNovuCatalogColumns}
        getLabel={(item: any) => item.label}
        getRowId={(item: any) => item.id}
        remote={{
          columns: hesabinNovuCatalogColumns,
          fetcher: (payload, fieldList) => hesabinNovuService.get(payload, fieldList),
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
        row={4}
        rowSpan={1}
        label="Hesabın nömrəsi"
        errorText={errors?.hesabinnomresi?.[0]  }
        value={values?.hesabinnomresi || ''}
        onChange={(val: any) => handleFieldChange('hesabinnomresi', val)}
        labelColSpan={2}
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
        label="Xəzinə hesab kodu"
        errorText={errors?.xezinehesabkodu?.[0]  }
        value={values?.xezinehesabkodu || ''}
        onChange={(val: any) => handleFieldChange('xezinehesabkodu', val)}
        labelColSpan={2}
        inputColSpan={5}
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
        row={6}
        rowSpan={1}
        label="Valyuta"
        errorText={errors?.valyutamezenneleri?.[0]  }
        value={valyutamezenneleriItem ? [valyutamezenneleriItem] : []}
        onChange={(val: any) => {
          const item = Array.isArray(val) ? val[0] : val;
          setValyutamezenneleriItem(item ?? null);
          onChange({ ...values, valyutamezenneleriId: item?.id ?? '' });
        }}
        labelColSpan={2}
        inputColSpan={5}
        labelPosition="left"
        hasLabel={true}
        labelStyle={{ backgroundColor: "#ffffff", color: "#000000", fontSize: 12, fontWeight: 600 }}
        selectedId={ values?.valyutamezenneleriId }
        showMoreColumns={valyutamezenneleriCatalogColumns}
        getLabel={(item: any) => item.label}
        getRowId={(item: any) => item.id}
        remote={{
          columns: valyutamezenneleriCatalogColumns,
          fetcher: (payload, fieldList) => valyutamezenneleriService.get(payload, fieldList),
          mapItems: (response) => {
            const items = response?.data?.items ?? [];
            return items.map((item: any) => ({
              id: item.id,
              label: item.valyuta,
              valyuta: item.valyuta,

            }));
          },
          mapTotalCount: (response) => response?.data?.totalCount,
          enabled: true,
          deps : [payload],
          payload : payload,
        }}
      />
      <S_Label
        col={8}
        row={1}
        colSpan={5}
        rowSpan={1}
        label="Hesab açılıb"
        text="Hesab açılıb"
        line={false}
        labelStyle={{ backgroundColor: "#ffffff", color: "#000000", fontSize: 12, fontWeight: 600 }}
      />
      <S_RadioGroup
        col={8}
        row={2}
        colSpan={5}
        rowSpan={1}
        errorText={errors?.isOlkeDaxilinde?.[0]}
        value={values?.isOlkeDaxilinde}
        onChange={(val: any) => handleFieldChange('isOlkeDaxilinde', val)}
        labelColSpan={1}
        inputColSpan={1}
        labelPosition="left"
        hasLabel={true}
        labelStyle={{ backgroundColor: "#ffffff", color: "#000000", fontSize: 12, fontWeight: 200 }}
        options={[{ value: 1, label: "Ölkə daxilində" }, { value: 2, label: "Ölkə xaricində" }]}
        direction="horizontal"
      />
      <S_Checkbox
        col={8}
        row={3}
        colSpan={3}
        rowSpan={1}
        label="Əsas hesab"
        labelColSpan={1}
        inputColSpan={1}
        labelPosition="left"
        hasLabel={true}
        errorText={errors?.esashesab?.[0]}
        checked={normalizedValues?.esashesab}
        onCheckedChange={(val: any) => handleFieldChange('esashesab', val.checked === true)}
        labelStyle={{ backgroundColor: "#ffffff", color: "#000000", fontSize: 12, fontWeight: 600 }}
      />
      <S_Checkbox
        col={8}
        row={4}
        colSpan={4}
        rowSpan={1}
        label="Müxbirləşmədə nəzərə alma"
        labelColSpan={1}
        inputColSpan={1}
        labelPosition="left"
        hasLabel={true}
        errorText={errors?.muxbirlesmedenezerealma?.[0]}
        checked={normalizedValues?.muxbirlesmedenezerealma}
        onCheckedChange={(val: any) => handleFieldChange('muxbirlesmedenezerealma', val.checked === true)}
        labelStyle={{ backgroundColor: "#ffffff", color: "#000000", fontSize: 12, fontWeight: 600 }}
      />
      <S_Checkbox
        col={8}
        row={5}
        colSpan={5}
        rowSpan={1}
        label="Ödəmə üzrə ərizələr olmadan pul vəsaitlərinin silinməsinə icazə ver"
        labelColSpan={1}
        inputColSpan={1}
        labelPosition="left"
        hasLabel={true}
        errorText={errors?.odemeuzreerizelerolmadanpulvesaitlerininsilinmesineicazever?.[0]}
        checked={normalizedValues?.odemeuzreerizelerolmadanpulvesaitlerininsilinmesineicazever}
        onCheckedChange={(val: any) => handleFieldChange('odemeuzreerizelerolmadanpulvesaitlerininsilinmesineicazever', val.checked === true)}
        labelStyle={{ backgroundColor: "#ffffff", color: "#000000", fontSize: 12, fontWeight: 600 }}
      />
      <S_Checkbox
        col={8}
        row={6}
        colSpan={5}
        rowSpan={1}
        label="Hesab bağlıdır"
        labelColSpan={1}
        inputColSpan={1}
        labelPosition="left"
        hasLabel={true}
        errorText={errors?.hesabbaglidir?.[0]}
        checked={normalizedValues?.hesabbaglidir}
        onCheckedChange={(val: any) => handleFieldChange('hesabbaglidir', val.checked === true)}
        labelStyle={{ backgroundColor: "#ffffff", color: "#000000", fontSize: 12, fontWeight: 600 }}
      />
      <S_NumberBox
        col={8}
        row={7}
        rowSpan={1}
        label="Ödənişin icra müddəti, gün"
        errorText={errors?.odenisinicramuddetigun?.[0]  }
        value={values?.odenisinicramuddetigun || 0}
        onNumberChange={(val: any) => {
         const backendVal = val ? val.toString().replace(/ /g, '').replace(',', '.') : '';
         handleFieldChange('odenisinicramuddetigun', backendVal);
        }}
        labelColSpan={2}
        inputColSpan={1}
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
      <S_Label
        col={1}
        row={8}
        colSpan={3}
        rowSpan={1}
        label="Hesabın açıldığı bank"
        text="Hesabın açıldığı bank"
        line={false}
        labelStyle={{ backgroundColor: "#ffffff", color: "#000000", fontSize: 12, fontWeight: 600 }}
      />
      <S_GroupBox
        col={1}
        row={9}
        colSpan={7}
        rowSpan={7}
        label="Field"
        title="Əsas"
        titleColor="#000000"
        backgroundColor="#ffffff"
      >
        <S_Checkbox
        col={1}
        row={2}
        colSpan={2}
        rowSpan={1}
        label="Bank rekvizitlərini dəyiş"
        labelColSpan={1}
        inputColSpan={1}
        labelPosition="left"
        hasLabel={true}
        errorText={errors?.esas_Bankrekvizitlerinideyis?.[0]}
        checked={normalizedValues?.esas_Bankrekvizitlerinideyis}
        onCheckedChange={(val: any) => handleFieldChange('esas_Bankrekvizitlerinideyis', val.checked === true)}
        labelStyle={{ backgroundColor: "#ffffff", color: "#000000", fontSize: 12, fontWeight: 600 }}
        />
        <S_Textbox
        col={1}
        row={3}
        rowSpan={1}
        label="BEK"
        errorText={errors?.esas_BEK?.[0]  }
        value={values?.esas_BEK || ''}
        onChange={(val: any) => handleFieldChange('esas_BEK', val)}
        labelColSpan={5}
        inputColSpan={2}
        labelPosition="left"
        hasLabel={true}
        labelStyle={{ backgroundColor: "#ffffff", color: "#000000", fontSize: 12, fontWeight: 600 }}
        inputTextStyle={{ color: "#000000", fontSize: 12, fontWeight: 600 }}
        placeholder="Catalog olacaq"
        placeholderStyle={{ color: "#b2b2b2", fontSize: 12, fontWeight: 600 }}
        descriptionStyle={{ color: "#000000", fontSize: 12, fontWeight: 600 }}
        backgroundColor="#ffffff"
        />
        <S_Textbox
        col={1}
        row={4}
        rowSpan={1}
        label="SWIFT BIC"
        errorText={errors?.esas_SWIFTBIC?.[0]  }
        value={values?.esas_SWIFTBIC || ''}
        onChange={(val: any) => handleFieldChange('esas_SWIFTBIC', val)}
        labelColSpan={5}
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
        col={1}
        row={6}
        rowSpan={1}
        label="Adı"
        errorText={errors?.esas_Adi?.[0]  }
        value={values?.esas_Adi || ''}
        onChange={(val: any) => handleFieldChange('esas_Adi', val)}
        labelColSpan={2}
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
        label="Müxbir hesab"
        errorText={errors?.esas_Muxbirhesab?.[0]  }
        value={values?.esas_Muxbirhesab || ''}
        onChange={(val: any) => handleFieldChange('esas_Muxbirhesab', val)}
        labelColSpan={2}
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
        row={7}
        rowSpan={1}
        label="Şəhər"
        errorText={errors?.esas_Seher?.[0]  }
        value={values?.esas_Seher || ''}
        onChange={(val: any) => handleFieldChange('esas_Seher', val)}
        labelColSpan={2}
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
      <S_GroupBox
        col={8}
        row={9}
        colSpan={5}
        rowSpan={8}
        label="Field"
        titleColor="#000000"
        backgroundColor="#ffffff"
      >
        <S_Checkbox
        col={1}
        row={2}
        colSpan={5}
        rowSpan={1}
        label="Ödəmələr digər bankda açılmış müxbir hesablar vasitəsilə aparılır"
        labelColSpan={1}
        inputColSpan={1}
        labelPosition="left"
        hasLabel={true}
        errorText={errors?.null_Odemelerdigerbankdaacilmismuxbirhesablarvasitesileaparilir?.[0]}
        checked={normalizedValues?.null_Odemelerdigerbankdaacilmismuxbirhesablarvasitesileaparilir}
        onCheckedChange={(val: any) => handleFieldChange('null_Odemelerdigerbankdaacilmismuxbirhesablarvasitesileaparilir', val.checked === true)}
        labelStyle={{ backgroundColor: "#ffffff", color: "#000000", fontSize: 12, fontWeight: 600 }}
        />
        <S_Checkbox
        col={1}
        row={3}
        colSpan={5}
        rowSpan={1}
        label="Bank rekvizitlərini dəyiş"
        labelColSpan={1}
        inputColSpan={1}
        labelPosition="left"
        hasLabel={true}
        errorText={errors?.null_Bankrekvizitlerinideyis?.[0]}
        checked={normalizedValues?.null_Bankrekvizitlerinideyis}
        onCheckedChange={(val: any) => handleFieldChange('null_Bankrekvizitlerinideyis', val.checked === true)}
        labelStyle={{ backgroundColor: "#ffffff", color: "#000000", fontSize: 12, fontWeight: 600 }}
        />
        <S_Textbox
        col={1}
        row={4}
        rowSpan={1}
        label="BEK"
        errorText={errors?.null_BEK?.[0]  }
        value={values?.null_BEK || ''}
        onChange={(val: any) => handleFieldChange('null_BEK', val)}
        labelColSpan={3}
        inputColSpan={2}
        labelPosition="left"
        hasLabel={true}
        labelStyle={{ backgroundColor: "#ffffff", color: "#000000", fontSize: 12, fontWeight: 600 }}
        inputTextStyle={{ color: "#000000", fontSize: 12, fontWeight: 600 }}
        placeholder="Catalog olacaq"
        placeholderStyle={{ color: "#b2b2b2", fontSize: 12, fontWeight: 600 }}
        descriptionStyle={{ color: "#000000", fontSize: 12, fontWeight: 600 }}
        backgroundColor="#ffffff"
        />
        <S_Textbox
        col={1}
        row={5}
        rowSpan={1}
        label="SWIFT BIC"
        errorText={errors?.null_SWIFTBIC?.[0]  }
        value={values?.null_SWIFTBIC || ''}
        onChange={(val: any) => handleFieldChange('null_SWIFTBIC', val)}
        labelColSpan={3}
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
        col={1}
        row={6}
        rowSpan={1}
        label="Müxbir hesab"
        errorText={errors?.null_Muxbirhesab?.[0]  }
        value={values?.null_Muxbirhesab || ''}
        onChange={(val: any) => handleFieldChange('null_Muxbirhesab', val)}
        labelColSpan={2}
        inputColSpan={3}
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
        row={7}
        rowSpan={1}
        label="Adı"
        errorText={errors?.null_Adi?.[0]  }
        value={values?.null_Adi || ''}
        onChange={(val: any) => handleFieldChange('null_Adi', val)}
        labelColSpan={2}
        inputColSpan={3}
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
        row={8}
        rowSpan={1}
        label="Şəhər"
        errorText={errors?.null_Seher?.[0]  }
        value={values?.null_Seher || ''}
        onChange={(val: any) => handleFieldChange('null_Seher', val)}
        labelColSpan={2}
        inputColSpan={3}
        labelPosition="left"
        hasLabel={true}
        labelStyle={{ backgroundColor: "#ffffff", color: "#000000", fontSize: 12, fontWeight: 600 }}
        inputTextStyle={{ color: "#000000", fontSize: 12, fontWeight: 600 }}
        placeholderStyle={{ color: "#b2b2b2", fontSize: 12, fontWeight: 600 }}
        descriptionStyle={{ color: "#000000", fontSize: 12, fontWeight: 600 }}
        backgroundColor="#ffffff"
        />
        
      </S_GroupBox>
 
    </div>
  );
});

export default Bankhesablari_EsasTab;