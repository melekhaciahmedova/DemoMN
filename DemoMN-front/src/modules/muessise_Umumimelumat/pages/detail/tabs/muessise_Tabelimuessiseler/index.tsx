import { GeneratorTableItem } from '@/ui'
import React, { forwardRef,useState } from 'react'
import styles from '@/app/main.module.css'
import { TabRef } from '@/modules/muessise_Umumimelumat/types/tab-ref'
import { useTableRequestPayload } from '@/shared/hooks/useTableRequestPayload'



interface Muessise_TabelimuessiselerTabProps {
  values: {
    
  };
  onChange: (vals: any) => void;
  errors: Record<string, string[]>;
}

const Muessise_TabelimuessiselerTab = forwardRef<TabRef, Muessise_TabelimuessiselerTabProps>(({ values, onChange, errors }, ref) => {

    
const muessise_TabelimuessiselerColumns = [
        {
            id: "Tabelimuessiselerinadi",
            title: "Tabeli müəssisələrin adı",
            canFilter:true,
            canSort:true,
            gridWidth:1,
            type: "TextBox",
        },
        {
            id: "VOEN",
            title: "VÖEN",
            canFilter:true,
            canSort:true,
            gridWidth:1,
            type: "TextBox",
        },
        {
            id: "Kodu",
            title: "Kodu",
            canFilter:true,
            canSort:true,
            gridWidth:1,
            type: "TextBox",
        },
        {
            id: "Ardicilliq",
            title: "Ardıcıllıq",
            canFilter:true,
            canSort:true,
            gridWidth:1,
            type: "TextBox",
        },
        {
            id: "Serh",
            title: "Şərh",
            canFilter:true,
            canSort:true,
            gridWidth:1,
            type: "TextBox",
        },
]

    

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




  return (
    <div className={styles.wrapper}>
      <GeneratorTableItem
        col={1}
        row={1}
        colSpan={12}
        rowSpan={8}
        label="Table"
        requestService={{ length: 4 }}
        navigation="muessise_Umumimelumat"
        tabId={values?.id}
        onChange={(rows: any[]) => {
onChange({
     muessise_TabelimuessiselerRows : rows,
});
}}
        item={{
            id: "muessise_Tabelimuessiseler-table",
            type: "table",
            rows: values?.muessise_TabelimuessiselerRows || [],
            columns :muessise_TabelimuessiselerColumns,
            inputProps: {
                            tableConfig: {
                                                title: "Muessise_Tabelimuessiseler"
                                            }
                        }
        }}
      />
 
    </div>
  );
});

export default Muessise_TabelimuessiselerTab;