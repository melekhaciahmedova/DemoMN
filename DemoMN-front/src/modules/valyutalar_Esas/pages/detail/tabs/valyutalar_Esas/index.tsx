import { S_Textbox, S_Checkbox, S_NumberBox, S_Label, S_Catalog, S_GroupBox, GeneratorTableItem } from '@/ui'
import React, { forwardRef,useState } from 'react'
import styles from '@/app/main.module.css'
import { TabRef } from '@/modules/valyutalar_Esas/types/tab-ref'
import { useTableRequestPayload } from '@/shared/hooks/useTableRequestPayload'
import { cinsService } from '@/modules/cins/services/Cins.service'
import { cinsService } from '@/modules/cins/services/Cins.service'
import { kesrDereceSayiService } from '@/modules/kesrDereceSayi/services/KesrDereceSayi.service'



interface Valyutalar_EsasTabProps {
  values: {
    valyutaninadi: string;
reqemsalkod: string;
simvolkodu: string;
eliledaxiledilir: boolean;
internetdenyuklenir: boolean;
basqavalyutaninmezennesiilebaglidir: boolean;
dusturuzrehesablanir: boolean;
elaveedilmismebleg: number;
bir: string;
bes: string;
iki: string;
bir_: string;
iki_: string;
bes_: string;
mebleginsozleyazilmamisali_Mebleg: number;
mebleginsozleyazilmamisali_Mebleginyazilisi: string;
textBox: string;
textBox1: string;

  };
  onChange: (vals: any) => void;
  errors: Record<string, string[]>;
}

const Valyutalar_EsasTab = forwardRef<TabRef, Valyutalar_EsasTabProps>(({ values, onChange, errors }, ref) => {

 const [cinsItem, setCinsItem] = useState<any | null>(null);
 const [cinsItem, setCinsItem] = useState<any | null>(null);
 const [kesrDereceSayiItem, setKesrDereceSayiItem] = useState<any | null>(null);
    
const valyutamezenneleriColumns = [
        {
            id: "Mezennenintarixi",
            title: "Məzənnənin tarixi",
            canFilter:true,
            canSort:true,
            gridWidth:1,
            type: "Date",
        },
        {
            id: "Valyuta",
            title: "Valyuta",
            canFilter:true,
            canSort:true,
            gridWidth:1,
            type: "TextBox",
        },
        {
            id: "Mezenne",
            title: "Məzənnə",
            canFilter:true,
            canSort:true,
            gridWidth:1,
            type: "NumberBox",
        },
        {
            id: "Tambolunme",
            title: "Tam bölünmə",
            canFilter:true,
            canSort:true,
            gridWidth:1,
            type: "TextBox",
        },
]

    

   const normalizedValues = {
     ...values,
     eliledaxiledilir : values?.eliledaxiledilir === true,
     internetdenyuklenir : values?.internetdenyuklenir === true,
     basqavalyutaninmezennesiilebaglidir : values?.basqavalyutaninmezennesiilebaglidir === true,
     dusturuzrehesablanir : values?.dusturuzrehesablanir === true,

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


const cinsCatalogColumns = [
 { accessorKey: 'id', header: 'Id', filterVariant: 'text', placeholder: 'Id' },
 { accessorKey: 'value', header: 'Value', filterVariant: 'text', placeholder: 'Value' },
];
const cinsCatalogColumns = [
 { accessorKey: 'id', header: 'Id', filterVariant: 'text', placeholder: 'Id' },
 { accessorKey: 'value', header: 'Value', filterVariant: 'text', placeholder: 'Value' },
];
const kesrDereceSayiCatalogColumns = [
 { accessorKey: 'id', header: 'Id', filterVariant: 'text', placeholder: 'Id' },
 { accessorKey: 'value', header: 'Value', filterVariant: 'text', placeholder: 'Value' },
];


  return (
    <div className={styles.wrapper}>
      <S_Textbox
        col={1}
        row={1}
        rowSpan={1}
        label="Valyutanın adı"
        errorText={errors?.valyutaninadi?.[0]  }
        value={values?.valyutaninadi || ''}
        onChange={(val: any) => handleFieldChange('valyutaninadi', val)}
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
        row={1}
        rowSpan={1}
        label="Rəqəmsal kod"
        errorText={errors?.reqemsalkod?.[0]  }
        value={values?.reqemsalkod || ''}
        onChange={(val: any) => handleFieldChange('reqemsalkod', val)}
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
        col={11}
        row={1}
        rowSpan={1}
        label="Simvol kodu"
        errorText={errors?.simvolkodu?.[0]  }
        value={values?.simvolkodu || ''}
        onChange={(val: any) => handleFieldChange('simvolkodu', val)}
        labelColSpan={1}
        inputColSpan={1}
        labelPosition="left"
        hasLabel={true}
        labelStyle={{ backgroundColor: "#ffffff", color: "#000000", fontSize: 12, fontWeight: 600 }}
        inputTextStyle={{ color: "#000000", fontSize: 12, fontWeight: 600 }}
        placeholderStyle={{ color: "#b2b2b2", fontSize: 12, fontWeight: 600 }}
        descriptionStyle={{ color: "#000000", fontSize: 12, fontWeight: 600 }}
        backgroundColor="#ffffff"
      />
      <S_Checkbox
        col={1}
        row={3}
        colSpan={3}
        rowSpan={1}
        label="Əl ilə daxil edilir"
        labelColSpan={1}
        inputColSpan={1}
        labelPosition="left"
        hasLabel={true}
        errorText={errors?.eliledaxiledilir?.[0]}
        checked={normalizedValues?.eliledaxiledilir}
        onCheckedChange={(val: any) => handleFieldChange('eliledaxiledilir', val.checked === true)}
        labelStyle={{ backgroundColor: "#ffffff", color: "#000000", fontSize: 12, fontWeight: 600 }}
      />
      <S_Checkbox
        col={1}
        row={4}
        colSpan={2}
        rowSpan={1}
        label="İnternetdən yüklənir"
        labelColSpan={1}
        inputColSpan={1}
        labelPosition="left"
        hasLabel={true}
        errorText={errors?.internetdenyuklenir?.[0]}
        checked={normalizedValues?.internetdenyuklenir}
        onCheckedChange={(val: any) => handleFieldChange('internetdenyuklenir', val.checked === true)}
        labelStyle={{ backgroundColor: "#ffffff", color: "#000000", fontSize: 12, fontWeight: 600 }}
      />
      <S_Checkbox
        col={1}
        row={5}
        colSpan={2}
        rowSpan={1}
        label="Başqa valyutanın məzənnəsi ilə bağlıdır"
        labelColSpan={1}
        inputColSpan={1}
        labelPosition="left"
        hasLabel={true}
        errorText={errors?.basqavalyutaninmezennesiilebaglidir?.[0]}
        checked={normalizedValues?.basqavalyutaninmezennesiilebaglidir}
        onCheckedChange={(val: any) => handleFieldChange('basqavalyutaninmezennesiilebaglidir', val.checked === true)}
        labelStyle={{ backgroundColor: "#ffffff", color: "#000000", fontSize: 12, fontWeight: 600 }}
      />
      <S_Checkbox
        col={1}
        row={6}
        colSpan={2}
        rowSpan={1}
        label="Düstur üzrə hesablanır"
        labelColSpan={1}
        inputColSpan={1}
        labelPosition="left"
        hasLabel={true}
        errorText={errors?.dusturuzrehesablanir?.[0]}
        checked={normalizedValues?.dusturuzrehesablanir}
        onCheckedChange={(val: any) => handleFieldChange('dusturuzrehesablanir', val.checked === true)}
        labelStyle={{ backgroundColor: "#ffffff", color: "#000000", fontSize: 12, fontWeight: 600 }}
      />
      <S_NumberBox
        col={8}
        row={5}
        rowSpan={1}
        label="Əlavə edilmiş məbləğ"
        errorText={errors?.elaveedilmismebleg?.[0]  }
        value={values?.elaveedilmismebleg || 0}
        onNumberChange={(val: any) => {
         const backendVal = val ? val.toString().replace(/ /g, '').replace(',', '.') : '';
         handleFieldChange('elaveedilmismebleg', backendVal);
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
      <S_Label
        col={1}
        row={7}
        colSpan={1}
        rowSpan={1}
        label="Tam hissə"
        text="Tam hissə"
        line={false}
        labelStyle={{ backgroundColor: "#ffffff", color: "#000000", fontSize: 12, fontWeight: 600 }}
      />
      <S_Label
        col={4}
        row={7}
        colSpan={1}
        rowSpan={1}
        label="Kəsr hissəsi"
        text="Kəsr hissəsi"
        line={false}
        labelStyle={{ backgroundColor: "#ffffff", color: "#000000", fontSize: 12, fontWeight: 600 }}
      />
      <S_Catalog
        col={1}
        row={8}
        rowSpan={1}
        label="Cins"
        errorText={errors?.cins?.[0]  }
        value={cinsItem ? [cinsItem] : []}
        onChange={(val: any) => {
          const item = Array.isArray(val) ? val[0] : val;
          setCinsItem(item ?? null);
          onChange({ ...values, cinsId: item?.id ?? '' });
        }}
        labelColSpan={1}
        inputColSpan={2}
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
        row={9}
        rowSpan={1}
        label="Bir"
        errorText={errors?.bir?.[0]  }
        value={values?.bir || ''}
        onChange={(val: any) => handleFieldChange('bir', val)}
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
        col={1}
        row={11}
        rowSpan={1}
        label="Beş"
        errorText={errors?.bes?.[0]  }
        value={values?.bes || ''}
        onChange={(val: any) => handleFieldChange('bes', val)}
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
        col={1}
        row={10}
        rowSpan={1}
        label="İki"
        errorText={errors?.iki?.[0]  }
        value={values?.iki || ''}
        onChange={(val: any) => handleFieldChange('iki', val)}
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
        row={9}
        rowSpan={1}
        label="Bir_"
        errorText={errors?.bir_?.[0]  }
        value={values?.bir_ || ''}
        onChange={(val: any) => handleFieldChange('bir_', val)}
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
        col={4}
        row={8}
        rowSpan={1}
        label="Cins"
        errorText={errors?.cins?.[0]  }
        value={cinsItem ? [cinsItem] : []}
        onChange={(val: any) => {
          const item = Array.isArray(val) ? val[0] : val;
          setCinsItem(item ?? null);
          onChange({ ...values, cinsId: item?.id ?? '' });
        }}
        labelColSpan={1}
        inputColSpan={2}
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
        col={4}
        row={10}
        rowSpan={1}
        label="İki_"
        errorText={errors?.iki_?.[0]  }
        value={values?.iki_ || ''}
        onChange={(val: any) => handleFieldChange('iki_', val)}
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
        row={11}
        rowSpan={1}
        label="Beş_"
        errorText={errors?.bes_?.[0]  }
        value={values?.bes_ || ''}
        onChange={(val: any) => handleFieldChange('bes_', val)}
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
        col={4}
        row={12}
        rowSpan={1}
        label="Kəsr hissənin dərəcə sayı"
        errorText={errors?.kesrDereceSayi?.[0]  }
        value={kesrDereceSayiItem ? [kesrDereceSayiItem] : []}
        onChange={(val: any) => {
          const item = Array.isArray(val) ? val[0] : val;
          setKesrDereceSayiItem(item ?? null);
          onChange({ ...values, kesrDereceSayiId: item?.id ?? '' });
        }}
        labelColSpan={1}
        inputColSpan={2}
        labelPosition="left"
        hasLabel={true}
        labelStyle={{ backgroundColor: "#ffffff", color: "#000000", fontSize: 12, fontWeight: 600 }}
        selectedId={ values?.kesrDereceSayiId }
        showMoreColumns={kesrDereceSayiCatalogColumns}
        getLabel={(item: any) => item.label}
        getRowId={(item: any) => item.id}
        remote={{
          columns: kesrDereceSayiCatalogColumns,
          fetcher: (payload, fieldList) => kesrDereceSayiService.get(payload, fieldList),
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
      <S_GroupBox
        col={8}
        row={7}
        colSpan={5}
        rowSpan={4}
        label="Field"
        title="Məbləğin sözlə yazılma misalı"
        titleColor="#000000"
        backgroundColor="#ffffff"
      >
        <S_NumberBox
        col={1}
        row={2}
        rowSpan={1}
        label="Məbləğ"
        errorText={errors?.mebleginsozleyazilmamisali_Mebleg?.[0]  }
        value={values?.mebleginsozleyazilmamisali_Mebleg || 0}
        onNumberChange={(val: any) => {
        const backendVal = val ? val.toString().replace(/ /g, '').replace(',', '.') : '';
        handleFieldChange('mebleginsozleyazilmamisali_Mebleg', backendVal);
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
        <S_Textbox
        col={1}
        row={3}
        rowSpan={1}
        label="Məbləğin yazılışı"
        errorText={errors?.mebleginsozleyazilmamisali_Mebleginyazilisi?.[0]  }
        value={values?.mebleginsozleyazilmamisali_Mebleginyazilisi || ''}
        onChange={(val: any) => handleFieldChange('mebleginsozleyazilmamisali_Mebleginyazilisi', val)}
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
        
      </S_GroupBox>
      <GeneratorTableItem
        col={1}
        row={14}
        colSpan={12}
        rowSpan={5}
        label="Table"
        requestService={{ length: 4 }}
        navigation="valyutalar_Esas"
        tabId={values?.id}
        onChange={(rows: any[]) => {
onChange({
     valyutamezenneleriRows : rows,
});
}}
        item={{
            id: "valyutamezenneleri-table",
            type: "table",
            rows: values?.valyutamezenneleriRows || [],
            columns :valyutamezenneleriColumns,
            inputProps: {
                            tableConfig: {
                                                title: "Valyutamezenneleri",
                                                showTitle: true,
                                                titleStyle: {
                                                                        color: "#333333",
                                                                        fontSize: "13px",
                                                                        fontWeight: "600"
                                                                    },
                                                headerStyle: {
                                                                        backgroundColor: "#f3f3f3",
                                                                        color: "#333333",
                                                                        fontWeight: "600",
                                                                        textAlign: "left",
                                                                        border: true
                                                                    },
                                                bodyStyle: {
                                                                        backgroundColor: "#ffffff",
                                                                        color: "#333333",
                                                                        fontWeight: "400",
                                                                        textAlign: "left",
                                                                        border: true
                                                                    },
                                                minRows: 1,
                                                maxHeight: 340
                                            }
                        }
        }}
      />
      <S_Textbox
        col={3}
        row={5}
        rowSpan={1}
        label="TextBox"
        errorText={errors?.textBox?.[0]  }
        value={values?.textBox || ''}
        onChange={(val: any) => handleFieldChange('textBox', val)}
        labelColSpan={0}
        inputColSpan={3}
        labelPosition="left"
        hasLabel={false}
        labelStyle={{ backgroundColor: "#ffffff", color: "#000000", fontSize: 12, fontWeight: 600 }}
        inputTextStyle={{ color: "#000000", fontSize: 12, fontWeight: 600 }}
        placeholder="Catalog olacaq"
        placeholderStyle={{ color: "#b2b2b2", fontSize: 12, fontWeight: 600 }}
        descriptionStyle={{ color: "#000000", fontSize: 12, fontWeight: 600 }}
        backgroundColor="#ffffff"
      />
      <S_Textbox
        col={3}
        row={6}
        rowSpan={1}
        label="TextBox1"
        errorText={errors?.textBox1?.[0]  }
        value={values?.textBox1 || ''}
        onChange={(val: any) => handleFieldChange('textBox1', val)}
        labelColSpan={0}
        inputColSpan={3}
        labelPosition="left"
        hasLabel={false}
        labelStyle={{ backgroundColor: "#ffffff", color: "#000000", fontSize: 12, fontWeight: 600 }}
        inputTextStyle={{ color: "#000000", fontSize: 12, fontWeight: 600 }}
        placeholderStyle={{ color: "#b2b2b2", fontSize: 12, fontWeight: 600 }}
        descriptionStyle={{ color: "#000000", fontSize: 12, fontWeight: 600 }}
        backgroundColor="#ffffff"
      />
 
    </div>
  );
});

export default Valyutalar_EsasTab;