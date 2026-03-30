import { S_Textbox } from '@/ui'
import React, { forwardRef,useState } from 'react'
import styles from '@/app/main.module.css'
import { TabRef } from '@/modules/catalog69c9533c035ef67479d606c9_Esas/types/tab-ref'



interface Catalog69c9533c035ef67479d606c9_EsasTabProps {
  values: {
    textBox: string;

  };
  onChange: (vals: any) => void;
  errors: Record<string, string[]>;
}

const Catalog69c9533c035ef67479d606c9_EsasTab = forwardRef<TabRef, Catalog69c9533c035ef67479d606c9_EsasTabProps>(({ values, onChange, errors }, ref) => {

    
    

   const normalizedValues = {
     ...values,

    }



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
      <S_Textbox
        col={1}
        row={1}
        rowSpan={1}
        label="TextBox"
        errorText={errors?.textBox?.[0]  }
        value={values?.textBox || ''}
        onChange={(val: any) => handleFieldChange('textBox', val)}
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
 
    </div>
  );
});

export default Catalog69c9533c035ef67479d606c9_EsasTab;