import { S_Textbox, S_Catalog, S_Checkbox, S_Label, S_Info, S_NumberBox } from '@/ui'
import React, { forwardRef,useState } from 'react'
import styles from '@/app/main.module.css'
import { TabRef } from '@/modules/catalog69c965fb035ef67479d606ca_Esas/types/tab-ref'
import { useTableRequestPayload } from '@/shared/hooks/useTableRequestPayload'
import { fealiyyetNovuService } from '@/modules/fealiyyetNovu/services/FealiyyetNovu.service'
import { teskilatiHuquqiFormalarService } from '@/modules/teskilatiHuquqiFormalar/services/TeskilatiHuquqiFormalar.service'
import { fealiyyetNovuService } from '@/modules/fealiyyetNovu/services/FealiyyetNovu.service'
import { dovrilikService } from '@/modules/dovrilik/services/Dovrilik.service'
import { vegiUcotundaDovrilikService } from '@/modules/vegiUcotundaDovrilik/services/VegiUcotundaDovrilik.service'
import { ferqlerNovuService } from '@/modules/ferqlerNovu/services/FerqlerNovu.service'
import { muhasibatUcotundaHesablamaUsuluService } from '@/modules/muhasibatUcotundaHesablamaUsulu/services/MuhasibatUcotundaHesablamaUsulu.service'



interface Catalog69c965fb035ef67479d606ca_EsasTabProps {
  values: {
    adi: string;
kod: string;
muessisesertigelirevahidvergiSGVVodeyicisidir: boolean;
gelirvergisiuzrehesablamarinucotMUE1802tetbiqolunur: boolean;
muhasibatucotundadovrilik: boolean;
vergiucotundadovrilik: boolean;
muhasibatucotundahesablamausulu: boolean;
herayyenidenhesabla: boolean;
vergiucotundanormativusul: boolean;
eOFdanillikayirmafaizleri: boolean;
ilerzindeayirmalarinensonmebleg: boolean;
muessiseninemekdaslariuzredetallasdirlmaileemeyinodenisxercleri: boolean;
hesab538vastesileborcunqarsiliqlizacotu: boolean;
numberBox: number;
numberBox1: number;

  };
  onChange: (vals: any) => void;
  errors: Record<string, string[]>;
}

const Catalog69c965fb035ef67479d606ca_EsasTab = forwardRef<TabRef, Catalog69c965fb035ef67479d606ca_EsasTabProps>(({ values, onChange, errors }, ref) => {

 const [fealiyyetNovuItem, setFealiyyetNovuItem] = useState<any | null>(null);
 const [teskilatiHuquqiFormalarItem, setTeskilatiHuquqiFormalarItem] = useState<any | null>(null);
 const [fealiyyetNovuItem, setFealiyyetNovuItem] = useState<any | null>(null);
 const [dovrilikItem, setDovrilikItem] = useState<any | null>(null);
 const [vegiUcotundaDovrilikItem, setVegiUcotundaDovrilikItem] = useState<any | null>(null);
 const [ferqlerNovuItem, setFerqlerNovuItem] = useState<any | null>(null);
 const [muhasibatUcotundaHesablamaUsuluItem, setMuhasibatUcotundaHesablamaUsuluItem] = useState<any | null>(null);
    
    

   const normalizedValues = {
     ...values,
     muessisesertigelirevahidvergiSGVVodeyicisidir : values?.muessisesertigelirevahidvergiSGVVodeyicisidir === true,
     gelirvergisiuzrehesablamarinucotMUE1802tetbiqolunur : values?.gelirvergisiuzrehesablamarinucotMUE1802tetbiqolunur === true,
     muhasibatucotundadovrilik : values?.muhasibatucotundadovrilik === true,
     vergiucotundadovrilik : values?.vergiucotundadovrilik === true,
     muhasibatucotundahesablamausulu : values?.muhasibatucotundahesablamausulu === true,
     herayyenidenhesabla : values?.herayyenidenhesabla === true,
     vergiucotundanormativusul : values?.vergiucotundanormativusul === true,
     eOFdanillikayirmafaizleri : values?.eOFdanillikayirmafaizleri === true,
     ilerzindeayirmalarinensonmebleg : values?.ilerzindeayirmalarinensonmebleg === true,
     muessiseninemekdaslariuzredetallasdirlmaileemeyinodenisxercleri : values?.muessiseninemekdaslariuzredetallasdirlmaileemeyinodenisxercleri === true,
     hesab538vastesileborcunqarsiliqlizacotu : values?.hesab538vastesileborcunqarsiliqlizacotu === true,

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


const fealiyyetNovuCatalogColumns = [
 { accessorKey: 'id', header: 'Id', filterVariant: 'text', placeholder: 'Id' },
 { accessorKey: 'value', header: 'Value', filterVariant: 'text', placeholder: 'Value' },
];
const teskilatiHuquqiFormalarCatalogColumns = [
 { accessorKey: 'id', header: 'Id', filterVariant: 'text', placeholder: 'Id' },
 { accessorKey: 'value', header: 'Value', filterVariant: 'text', placeholder: 'Value' },
];
const fealiyyetNovuCatalogColumns = [
 { accessorKey: 'id', header: 'Id', filterVariant: 'text', placeholder: 'Id' },
 { accessorKey: 'value', header: 'Value', filterVariant: 'text', placeholder: 'Value' },
];
const dovrilikCatalogColumns = [
 { accessorKey: 'id', header: 'Id', filterVariant: 'text', placeholder: 'Id' },
 { accessorKey: 'value', header: 'Value', filterVariant: 'text', placeholder: 'Value' },
];
const vegiUcotundaDovrilikCatalogColumns = [
 { accessorKey: 'id', header: 'Id', filterVariant: 'text', placeholder: 'Id' },
 { accessorKey: 'value', header: 'Value', filterVariant: 'text', placeholder: 'Value' },
];
const ferqlerNovuCatalogColumns = [
 { accessorKey: 'id', header: 'Id', filterVariant: 'text', placeholder: 'Id' },
 { accessorKey: 'value', header: 'Value', filterVariant: 'text', placeholder: 'Value' },
];
const muhasibatUcotundaHesablamaUsuluCatalogColumns = [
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
        col={5}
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
      <S_Catalog
        col={1}
        row={2}
        rowSpan={1}
        label="Fəaliyyət növü"
        errorText={errors?.fealiyyetNovu?.[0]  }
        value={fealiyyetNovuItem ? [fealiyyetNovuItem] : []}
        onChange={(val: any) => {
          const item = Array.isArray(val) ? val[0] : val;
          setFealiyyetNovuItem(item ?? null);
          onChange({ ...values, fealiyyetNovuId: item?.id ?? '' });
        }}
        labelColSpan={2}
        inputColSpan={5}
        labelPosition="left"
        hasLabel={true}
        labelStyle={{ backgroundColor: "#ffffff", color: "#000000", fontSize: 12, fontWeight: 600 }}
        selectedId={ values?.fealiyyetNovuId }
        showMoreColumns={fealiyyetNovuCatalogColumns}
        getLabel={(item: any) => item.label}
        getRowId={(item: any) => item.id}
        remote={{
          columns: fealiyyetNovuCatalogColumns,
          fetcher: (payload, fieldList) => fealiyyetNovuService.get(payload, fieldList),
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
        row={3}
        rowSpan={1}
        label="Hüquqi şəxslərin təşkilati-hüquqi formaları"
        errorText={errors?.teskilatiHuquqiFormalar?.[0]  }
        value={teskilatiHuquqiFormalarItem ? [teskilatiHuquqiFormalarItem] : []}
        onChange={(val: any) => {
          const item = Array.isArray(val) ? val[0] : val;
          setTeskilatiHuquqiFormalarItem(item ?? null);
          onChange({ ...values, teskilatiHuquqiFormalarId: item?.id ?? '' });
        }}
        labelColSpan={2}
        inputColSpan={5}
        labelPosition="left"
        hasLabel={true}
        labelStyle={{ backgroundColor: "#ffffff", color: "#000000", fontSize: 12, fontWeight: 600 }}
        selectedId={ values?.teskilatiHuquqiFormalarId }
        showMoreColumns={teskilatiHuquqiFormalarCatalogColumns}
        getLabel={(item: any) => item.label}
        getRowId={(item: any) => item.id}
        remote={{
          columns: teskilatiHuquqiFormalarCatalogColumns,
          fetcher: (payload, fieldList) => teskilatiHuquqiFormalarService.get(payload, fieldList),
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
      <S_Checkbox
        col={1}
        row={4}
        colSpan={4}
        rowSpan={1}
        label="Müəssisə şərti gəlirə vahid vergi (ŞGVV) ödəyicisidir"
        labelColSpan={1}
        inputColSpan={1}
        labelPosition="left"
        hasLabel={true}
        errorText={errors?.muessisesertigelirevahidvergiSGVVodeyicisidir?.[0]}
        checked={normalizedValues?.muessisesertigelirevahidvergiSGVVodeyicisidir}
        onCheckedChange={(val: any) => handleFieldChange('muessisesertigelirevahidvergiSGVVodeyicisidir', val.checked === true)}
        labelStyle={{ backgroundColor: "#ffffff", color: "#000000", fontSize: 12, fontWeight: 600 }}
      />
      <S_Catalog
        col={1}
        row={5}
        rowSpan={1}
        label="Fəaliyyət növləri üzrə bölüşdürmə bazası"
        errorText={errors?.fealiyyetNovu?.[0]  }
        value={fealiyyetNovuItem ? [fealiyyetNovuItem] : []}
        onChange={(val: any) => {
          const item = Array.isArray(val) ? val[0] : val;
          setFealiyyetNovuItem(item ?? null);
          onChange({ ...values, fealiyyetNovuId: item?.id ?? '' });
        }}
        labelColSpan={2}
        inputColSpan={5}
        labelPosition="left"
        hasLabel={true}
        labelStyle={{ backgroundColor: "#ffffff", color: "#000000", fontSize: 12, fontWeight: 600 }}
        selectedId={ values?.fealiyyetNovuId }
        showMoreColumns={fealiyyetNovuCatalogColumns}
        getLabel={(item: any) => item.label}
        getRowId={(item: any) => item.id}
        remote={{
          columns: fealiyyetNovuCatalogColumns,
          fetcher: (payload, fieldList) => fealiyyetNovuService.get(payload, fieldList),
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
      <S_Checkbox
        col={1}
        row={6}
        colSpan={4}
        rowSpan={1}
        label="Gəlir vergisi üzrə hesablamarın uçot MUƏ 18/02 tətbiq olunur"
        labelColSpan={1}
        inputColSpan={1}
        labelPosition="left"
        hasLabel={true}
        errorText={errors?.gelirvergisiuzrehesablamarinucotMUE1802tetbiqolunur?.[0]}
        checked={normalizedValues?.gelirvergisiuzrehesablamarinucotMUE1802tetbiqolunur}
        onCheckedChange={(val: any) => handleFieldChange('gelirvergisiuzrehesablamarinucotMUE1802tetbiqolunur', val.checked === true)}
        labelStyle={{ backgroundColor: "#ffffff", color: "#000000", fontSize: 12, fontWeight: 600 }}
      />
      <S_Label
        col={1}
        row={10}
        colSpan={3}
        rowSpan={1}
        label="Şübhəli borclar üzrə ehtiyatlı formalaşdır"
        text="Şübhəli borclar üzrə ehtiyatlı formalaşdır"
        line={false}
        labelStyle={{ backgroundColor: "#ffffff", color: "#000000", fontSize: 12, fontWeight: 600 }}
      />
      <S_Checkbox
        col={1}
        row={11}
        colSpan={2}
        rowSpan={1}
        label="Mühasibat uçotunda, dövrilik"
        labelColSpan={1}
        inputColSpan={1}
        labelPosition="left"
        hasLabel={true}
        errorText={errors?.muhasibatucotundadovrilik?.[0]}
        checked={normalizedValues?.muhasibatucotundadovrilik}
        onCheckedChange={(val: any) => handleFieldChange('muhasibatucotundadovrilik', val.checked === true)}
        labelStyle={{ backgroundColor: "#ffffff", color: "#000000", fontSize: 12, fontWeight: 600 }}
      />
      <S_Catalog
        col={3}
        row={11}
        rowSpan={1}
        label="Catalog"
        errorText={errors?.dovrilik?.[0]  }
        value={dovrilikItem ? [dovrilikItem] : []}
        onChange={(val: any) => {
          const item = Array.isArray(val) ? val[0] : val;
          setDovrilikItem(item ?? null);
          onChange({ ...values, dovrilikId: item?.id ?? '' });
        }}
        labelColSpan={0}
        inputColSpan={5}
        labelPosition="left"
        hasLabel={false}
        labelStyle={{ backgroundColor: "#ffffff", color: "#000000", fontSize: 12, fontWeight: 600 }}
        selectedId={ values?.dovrilikId }
        showMoreColumns={dovrilikCatalogColumns}
        getLabel={(item: any) => item.label}
        getRowId={(item: any) => item.id}
        remote={{
          columns: dovrilikCatalogColumns,
          fetcher: (payload, fieldList) => dovrilikService.get(payload, fieldList),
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
      <S_Checkbox
        col={1}
        row={12}
        colSpan={2}
        rowSpan={1}
        label="Vergi uçotunda, dövrilik"
        labelColSpan={1}
        inputColSpan={1}
        labelPosition="left"
        hasLabel={true}
        errorText={errors?.vergiucotundadovrilik?.[0]}
        checked={normalizedValues?.vergiucotundadovrilik}
        onCheckedChange={(val: any) => handleFieldChange('vergiucotundadovrilik', val.checked === true)}
        labelStyle={{ backgroundColor: "#ffffff", color: "#000000", fontSize: 12, fontWeight: 600 }}
      />
      <S_Catalog
        col={3}
        row={12}
        rowSpan={1}
        label="Catalog"
        errorText={errors?.vegiUcotundaDovrilik?.[0]  }
        value={vegiUcotundaDovrilikItem ? [vegiUcotundaDovrilikItem] : []}
        onChange={(val: any) => {
          const item = Array.isArray(val) ? val[0] : val;
          setVegiUcotundaDovrilikItem(item ?? null);
          onChange({ ...values, vegiUcotundaDovrilikId: item?.id ?? '' });
        }}
        labelColSpan={0}
        inputColSpan={5}
        labelPosition="left"
        hasLabel={false}
        labelStyle={{ backgroundColor: "#ffffff", color: "#000000", fontSize: 12, fontWeight: 600 }}
        selectedId={ values?.vegiUcotundaDovrilikId }
        showMoreColumns={vegiUcotundaDovrilikCatalogColumns}
        getLabel={(item: any) => item.label}
        getRowId={(item: any) => item.id}
        remote={{
          columns: vegiUcotundaDovrilikCatalogColumns,
          fetcher: (payload, fieldList) => vegiUcotundaDovrilikService.get(payload, fieldList),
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
        row={13}
        rowSpan={1}
        label="Fərqlər növü MUQ 18/02"
        errorText={errors?.ferqlerNovu?.[0]  }
        value={ferqlerNovuItem ? [ferqlerNovuItem] : []}
        onChange={(val: any) => {
          const item = Array.isArray(val) ? val[0] : val;
          setFerqlerNovuItem(item ?? null);
          onChange({ ...values, ferqlerNovuId: item?.id ?? '' });
        }}
        labelColSpan={2}
        inputColSpan={5}
        labelPosition="left"
        hasLabel={true}
        labelStyle={{ backgroundColor: "#ffffff", color: "#000000", fontSize: 12, fontWeight: 600 }}
        selectedId={ values?.ferqlerNovuId }
        showMoreColumns={ferqlerNovuCatalogColumns}
        getLabel={(item: any) => item.label}
        getRowId={(item: any) => item.id}
        remote={{
          columns: ferqlerNovuCatalogColumns,
          fetcher: (payload, fieldList) => ferqlerNovuService.get(payload, fieldList),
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
      <S_Label
        col={1}
        row={14}
        colSpan={6}
        rowSpan={1}
        label="Məzuniyyətlərin qiymətləndirmə ödəliklərini (ehtiyyatlarını) formalaşdır"
        text="Məzuniyyətlərin qiymətləndirmə ödəliklərini (ehtiyyatlarını) formalaşdır"
        line={false}
        labelStyle={{ backgroundColor: "#ffffff", color: "#000000", fontSize: 12, fontWeight: 600 }}
      />
      <S_Checkbox
        col={1}
        row={15}
        colSpan={2}
        rowSpan={1}
        label="Mühasibat uçotunda, hesablama üsulu"
        labelColSpan={1}
        inputColSpan={1}
        labelPosition="left"
        hasLabel={true}
        errorText={errors?.muhasibatucotundahesablamausulu?.[0]}
        checked={normalizedValues?.muhasibatucotundahesablamausulu}
        onCheckedChange={(val: any) => handleFieldChange('muhasibatucotundahesablamausulu', val.checked === true)}
        labelStyle={{ backgroundColor: "#ffffff", color: "#000000", fontSize: 12, fontWeight: 600 }}
      />
      <S_Catalog
        col={3}
        row={15}
        rowSpan={1}
        label="Catalog"
        errorText={errors?.muhasibatUcotundaHesablamaUsulu?.[0]  }
        value={muhasibatUcotundaHesablamaUsuluItem ? [muhasibatUcotundaHesablamaUsuluItem] : []}
        onChange={(val: any) => {
          const item = Array.isArray(val) ? val[0] : val;
          setMuhasibatUcotundaHesablamaUsuluItem(item ?? null);
          onChange({ ...values, muhasibatUcotundaHesablamaUsuluId: item?.id ?? '' });
        }}
        labelColSpan={0}
        inputColSpan={5}
        labelPosition="left"
        hasLabel={false}
        labelStyle={{ backgroundColor: "#ffffff", color: "#000000", fontSize: 12, fontWeight: 600 }}
        selectedId={ values?.muhasibatUcotundaHesablamaUsuluId }
        showMoreColumns={muhasibatUcotundaHesablamaUsuluCatalogColumns}
        getLabel={(item: any) => item.label}
        getRowId={(item: any) => item.id}
        remote={{
          columns: muhasibatUcotundaHesablamaUsuluCatalogColumns,
          fetcher: (payload, fieldList) => muhasibatUcotundaHesablamaUsuluService.get(payload, fieldList),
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
      <S_Checkbox
        col={1}
        row={16}
        colSpan={2}
        rowSpan={1}
        label="Hər ay yenidən hesabla"
        labelColSpan={1}
        inputColSpan={1}
        labelPosition="left"
        hasLabel={true}
        errorText={errors?.herayyenidenhesabla?.[0]}
        checked={normalizedValues?.herayyenidenhesabla}
        onCheckedChange={(val: any) => handleFieldChange('herayyenidenhesabla', val.checked === true)}
        labelStyle={{ backgroundColor: "#ffffff", color: "#000000", fontSize: 12, fontWeight: 600 }}
      />
      <S_Checkbox
        col={1}
        row={17}
        colSpan={2}
        rowSpan={1}
        label="Vergi uçotunda (normativ üsul)"
        labelColSpan={1}
        inputColSpan={1}
        labelPosition="left"
        hasLabel={true}
        errorText={errors?.vergiucotundanormativusul?.[0]}
        checked={normalizedValues?.vergiucotundanormativusul}
        onCheckedChange={(val: any) => handleFieldChange('vergiucotundanormativusul', val.checked === true)}
        labelStyle={{ backgroundColor: "#ffffff", color: "#000000", fontSize: 12, fontWeight: 600 }}
      />
      <S_Label
        col={1}
        row={18}
        colSpan={3}
        rowSpan={1}
        label="Normativ üsulun parametirləri"
        text="Normativ üsulun parametirləri"
        line={false}
        labelStyle={{ backgroundColor: "#ffffff", color: "#000000", fontSize: 12, fontWeight: 600 }}
      />
      <S_Checkbox
        col={1}
        row={19}
        colSpan={2}
        rowSpan={1}
        label="ƏÖF-dan illik ayırma faizləri"
        labelColSpan={1}
        inputColSpan={1}
        labelPosition="left"
        hasLabel={true}
        errorText={errors?.eOFdanillikayirmafaizleri?.[0]}
        checked={normalizedValues?.eOFdanillikayirmafaizleri}
        onCheckedChange={(val: any) => handleFieldChange('eOFdanillikayirmafaizleri', val.checked === true)}
        labelStyle={{ backgroundColor: "#ffffff", color: "#000000", fontSize: 12, fontWeight: 600 }}
      />
      <S_Checkbox
        col={1}
        row={20}
        colSpan={2}
        rowSpan={1}
        label="İl ərzində ayırmaların ən son məbləğ"
        labelColSpan={1}
        inputColSpan={1}
        labelPosition="left"
        hasLabel={true}
        errorText={errors?.ilerzindeayirmalarinensonmebleg?.[0]}
        checked={normalizedValues?.ilerzindeayirmalarinensonmebleg}
        onCheckedChange={(val: any) => handleFieldChange('ilerzindeayirmalarinensonmebleg', val.checked === true)}
        labelStyle={{ backgroundColor: "#ffffff", color: "#000000", fontSize: 12, fontWeight: 600 }}
      />
      <S_Checkbox
        col={8}
        row={10}
        colSpan={5}
        rowSpan={1}
        label="Müəssisənin əməkdaşları üzrə detallaşdırlma ilə əməyin ödəniş xərcləri"
        labelColSpan={1}
        inputColSpan={1}
        labelPosition="left"
        hasLabel={true}
        errorText={errors?.muessiseninemekdaslariuzredetallasdirlmaileemeyinodenisxercleri?.[0]}
        checked={normalizedValues?.muessiseninemekdaslariuzredetallasdirlmaileemeyinodenisxercleri}
        onCheckedChange={(val: any) => handleFieldChange('muessiseninemekdaslariuzredetallasdirlmaileemeyinodenisxercleri', val.checked === true)}
        labelStyle={{ backgroundColor: "#ffffff", color: "#000000", fontSize: 12, fontWeight: 600 }}
      />
      <S_Info
        col={8}
        row={11}
        colSpan={5}
        rowSpan={2}
        label="Müəssisənin işçi heyəti üzrə detallaşdırılmaqla hesab 70 \"Əməyi ödənişi\" üzrə əməyin ödənişi xərclərinin uçotunu apar"
        text="Müəssisənin işçi heyəti üzrə detallaşdırılmaqla hesab 70 \"Əməyi ödənişi\" üzrə əməyin ödənişi xərclərinin uçotunu apar"
        labelColSpan={1}
        labelPosition="left"
        hasLabel={true}
        labelStyle={{ backgroundColor: "#ffffff", color: "#000000", fontSize: 12, fontWeight: 600 }}
        backgroundColor="#ffffff"
        hasCheckbox={false}
        labelGap={0}
      />
      <S_Checkbox
        col={8}
        row={13}
        colSpan={5}
        rowSpan={1}
        label="Hesab 538 vastəsilə borcun qarşılıqlı zaçotu"
        labelColSpan={1}
        inputColSpan={1}
        labelPosition="left"
        hasLabel={true}
        errorText={errors?.hesab538vastesileborcunqarsiliqlizacotu?.[0]}
        checked={normalizedValues?.hesab538vastesileborcunqarsiliqlizacotu}
        onCheckedChange={(val: any) => handleFieldChange('hesab538vastesileborcunqarsiliqlizacotu', val.checked === true)}
        labelStyle={{ backgroundColor: "#ffffff", color: "#000000", fontSize: 12, fontWeight: 600 }}
      />
      <S_Info
        col={8}
        row={14}
        colSpan={5}
        rowSpan={2}
        label="Borcun qarşılıqlı zaçotunu hesab 538.03 (538.04) \"Müxtəlif debitor və kreditorlarla sair hesablaşmalar\" üzrə yaz"
        text="Borcun qarşılıqlı zaçotunu hesab 538.03 (538.04) \"Müxtəlif debitor və kreditorlarla sair hesablaşmalar\" üzrə yaz"
        labelColSpan={1}
        labelPosition="left"
        hasLabel={true}
        labelStyle={{ backgroundColor: "#ffffff", color: "#000000", fontSize: 12, fontWeight: 600 }}
        backgroundColor="#ffffff"
        hasCheckbox={false}
        labelGap={0}
      />
      <S_NumberBox
        col={3}
        row={20}
        rowSpan={1}
        label="NumberBox"
        errorText={errors?.numberBox?.[0]  }
        value={values?.numberBox || 0}
        onNumberChange={(val: any) => {
         const backendVal = val ? val.toString().replace(/ /g, '').replace(',', '.') : '';
         handleFieldChange('numberBox', backendVal);
        }}
        labelColSpan={0}
        inputColSpan={2}
        labelPosition="left"
        hasLabel={false}
        labelStyle={{ backgroundColor: "#ffffff", color: "#000000", fontSize: 12, fontWeight: 600 }}
        inputTextStyle={{ color: "#000000", fontSize: 12, fontWeight: 600 }}
        placeholderStyle={{ color: "#b2b2b2", fontSize: 12, fontWeight: 600 }}
        descriptionStyle={{ color: "#000000", fontSize: 12, fontWeight: 600 }}
        useGrouping={true}
        backgroundColor="#ffffff"
        numberType="decimal"
      />
      <S_NumberBox
        col={3}
        row={19}
        rowSpan={1}
        label="NumberBox1"
        errorText={errors?.numberBox1?.[0]  }
        value={values?.numberBox1 || 0}
        onNumberChange={(val: any) => {
         const backendVal = val ? val.toString().replace(/ /g, '').replace(',', '.') : '';
         handleFieldChange('numberBox1', backendVal);
        }}
        labelColSpan={0}
        inputColSpan={2}
        labelPosition="left"
        hasLabel={false}
        labelStyle={{ backgroundColor: "#ffffff", color: "#000000", fontSize: 12, fontWeight: 600 }}
        inputTextStyle={{ color: "#000000", fontSize: 12, fontWeight: 600 }}
        placeholderStyle={{ color: "#b2b2b2", fontSize: 12, fontWeight: 600 }}
        descriptionStyle={{ color: "#000000", fontSize: 12, fontWeight: 600 }}
        useGrouping={true}
        backgroundColor="#ffffff"
        numberType="decimal"
      />
 
    </div>
  );
});

export default Catalog69c965fb035ef67479d606ca_EsasTab;