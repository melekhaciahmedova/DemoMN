import React, { forwardRef, useCallback, useEffect, useImperativeHandle, useState } from 'react';

import styles from '@/app/main.module.css';

import { departmentService } from '@/modules/departament/services/Department.service';
import { TabRef } from '@/modules/departament/types/tab-ref';

import { useTableRequestPayload } from '@/shared/hooks/useTableRequestPayload';

import { S_Catalog, S_Checkbox, S_DatePicker, S_Input, S_MoneyBox, S_NumberBox, S_Textarea } from '@/ui';
import S_Label from '@/ui/label';
import Modal from '@/ui/modal';

interface GeneralTabProps {
    values: {
        checkbox1: boolean;
        checkbox2: boolean;
        number: string;
        code: string;
        type: any;
        subordinateEnterprise: string;
        mainEnterprise: string;
        short: string;
        full: string;
        work: string;
        forDocuments: string;
        sequence: string;
        voen: string;
        prefix: string;
        xiName: string;
        xnkCode: string;
        mainCreditOrder: string;
        mainCreditOrder2: string;
        registrationDate: string;
    };
    onChange: (vals: any) => void;
    errors?: Record<string, string[]>;
}

const GeneralTab = forwardRef<TabRef, GeneralTabProps>(({ values, onChange, errors }) => {
    const [mainEnterpriseItem, setMainEnterpriseItem] = useState<any | null>(null);

    const normalizedValues = {
        ...values,
        checkbox1: values?.checkbox1 === true,
        checkbox2: values?.checkbox2 === true,
    };
    const handleFieldChange = (name: string, value: any) => {
        if (value && typeof value === 'object' && 'checked' in value) {
            onChange({ ...normalizedValues, [name]: value.checked === true });
            return;
        }

        if (value?.target) {
            const t = value.target;
            const extracted = t.type === 'checkbox' ? !!t.checked : t.value;
            onChange({ ...normalizedValues, [name]: extracted });
            return;
        }

        onChange({ ...normalizedValues, [name]: value });
    };

    const catalogColumns = [
        { accessorKey: 'ad', header: 'ad', filterVariant: 'text', placeholder: 'Kod' },
        { accessorKey: 'nomre', header: 'nomre', filterVariant: 'text', placeholder: 'Adı' },
        { accessorKey: 'id', header: 'ID', filterVariant: 'text', placeholder: 'ID' },
    ];

    const { getPayload } = useTableRequestPayload();

    const payload = getPayload();
    const [amount, setAmount] = useState<number | string>(0);

    return (
        <div className={styles.wrapper}>
            <S_NumberBox
                label="Məbləğ"
                onNumberChange={setAmount}
                inputColSpan={12}
                numberType="decimal" // 'integer' | 'decimal'
                decimalLimit={2} // onluq hədd
                useGrouping={true} // 1 000 000 formatı
                groupSeparator=" " // ' ' | '.'
                showCalculator={true} // kalkulyator ikonu
                placeholder="0,00"
                col={1}
                row={1}
            />
        </div>
    );
});

export default GeneralTab;
