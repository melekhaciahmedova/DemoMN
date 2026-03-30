import { forwardRef } from 'react';

import styles from '@/app/main.module.css';

import { TabRef } from '@/modules/departament/types/tab-ref';

import { S_Checkbox, S_NumberBox, S_Textbox } from '@/ui';
import GeneratorTableItem from '@/ui/generatorTable';
import S_Label from '@/ui/label';

interface AccountingTabProps {
    values: {
        accountingPolicy: any;
        appliedPeriod: string;
        isHighTechParkResident: boolean;
        canTaxBeCharged: boolean;
        canTaxBeChargedAmount: string;
        allMovableProperty: boolean;
        allMovablePropertyAmount: string;
        oneAllowance: boolean;
        oneAllowanceAmount: string;
        installedAmount: string;
        total: string;
        isReducedRate: boolean;
    };
    onChange: (vals: any) => void;
}

const columns = [
    {
        id: 'ad',
        title: 'Ad',
        canFilter: true,
        canSort: true,
        type: 'textbox',
    },
    {
        id: 'soyad',
        title: 'Soyad',
        canFilter: false,
        canSort: true,
        type: 'textbox',
    },
    {
        id: 'maash',
        title: 'Maas',
        canFilter: false,
        canSort: false,
        type: 'textbox',
    },
];
const AccountingTab = forwardRef<TabRef, AccountingTabProps>(({ values, onChange }, ref) => {
    const handleFieldChange = (name: string, value: any) => {
        const extracted = value?.target
            ? value.target.type === 'checkbox'
                ? value.target.checked
                : value.target.value
            : value;

        onChange({ ...values, [name]: extracted });
    };

    return (
        <div className={styles.wrapper}>
            <S_Label
                col={1}
                row={1}
                colSpan={5}
                rowSpan={1}
                line
                label="Uçot siyasəti"
                labelStyle={{
                    color: '#0C1F45',
                    fontWeight: '600',
                    fontSize: '16',
                }}
            />

            <S_Textbox
                col={1}
                row={3}
                label="Tətbiq olunur"
                hasLabel={true}
                labelPosition="left"
                labelColSpan={1}
                inputColSpan={4}
                rowSpan={1}
                placeholder="Dekabr 2025"
                value={values?.appliedPeriod}
                icons={[
                    { node: '$', position: 'right', style: 'outline' },
                    { node: '$', position: 'right', style: 'outline' },
                ]}
                onChange={(val: any) => handleFieldChange('appliedPeriod', val)}
            />

            <S_Checkbox
                col={1}
                row={4}
                colSpan={4}
                label="Yüksək texnologiyalar Parkın rezidentidir"
                labelPosition="right"
                rowSpan={1}
                value={values?.isHighTechParkResident}
                labelStyle={{
                    color: '#6242ff',
                    fontSize: '12px',
                    fontWeight: '600',
                }}
                onChange={(val: any) => handleFieldChange('isHighTechParkResident', val)}
            />

            <S_Label
                col={1}
                row={5}
                colSpan={5}
                rowSpan={1}
                label="Güzəştlər"
                line
                labelStyle={{
                    color: '#0C1F45',
                    fontWeight: 'bold',
                    fontSize: '16',
                }}
            />

            <S_Checkbox
                col={1}
                row={6}
                colSpan={1}
                label="Vergi bu qədər alına bilər"
                labelPosition="right"
                rowSpan={1}
                value={values?.canTaxBeCharged}
                labelStyle={{
                    fontSize: '12px',
                }}
                onChange={(val: any) => handleFieldChange('canTaxBeCharged', val)}
            />

            <S_Textbox
                col={2}
                row={6}
                label=""
                hasLabel={false}
                labelPosition="left"
                labelColSpan={0}
                inputColSpan={4}
                rowSpan={1}
                description=""
                value={values?.canTaxBeChargedAmount}
                icons={[{ node: '$', position: 'right', style: 'outline' }]}
                onChange={(val: any) => handleFieldChange('canTaxBeChargedAmount', val)}
            />

            <S_Checkbox
                col={1}
                row={7}
                colSpan={1}
                label="Bütün daşınar əmlak"
                labelPosition="right"
                rowSpan={1}
                value={values?.allMovableProperty}
                labelStyle={{
                    fontSize: '12px',
                }}
                onChange={(val: any) => handleFieldChange('allMovableProperty', val)}
            />

            <S_Textbox
                col={2}
                row={7}
                label=""
                hasLabel={false}
                labelPosition="left"
                labelColSpan={0}
                inputColSpan={4}
                rowSpan={1}
                description=""
                value={values?.allMovablePropertyAmount}
                icons={[{ node: '$', position: 'right', style: 'outline' }]}
                onChange={(val: any) => handleFieldChange('allMovablePropertyAmount', val)}
            />

            <S_Checkbox
                col={1}
                row={8}
                colSpan={1}
                label="Bir müavinət mö"
                labelPosition="right"
                rowSpan={1}
                value={values?.oneAllowance}
                labelStyle={{
                    fontSize: '12px',
                }}
                onChange={(val: any) => handleFieldChange('oneAllowance', val)}
            />

            <S_Textbox
                col={2}
                row={8}
                label=""
                hasLabel={false}
                labelPosition="left"
                labelColSpan={0}
                inputColSpan={4}
                rowSpan={1}
                description=""
                value={values?.oneAllowanceAmount}
                icons={[{ node: '$', position: 'right', style: 'outline' }]}
                onChange={(val: any) => handleFieldChange('oneAllowanceAmount', val)}
            />

            <S_Textbox
                col={1}
                row={9}
                label="Quraşdırılmış bu t..."
                hasLabel={true}
                labelPosition="left"
                labelColSpan={1}
                labelGap={24}
                inputColSpan={4}
                rowSpan={1}
                placeholder="Placeholder"
                value={values?.installedAmount}
                icons={[{ node: '$', position: 'right', style: 'outline' }]}
                onChange={(val: any) => handleFieldChange('installedAmount', val)}
            />

            <S_NumberBox
                col={7}
                row={1}
                label="Ümumi"
                hasLabel={true}
                labelPosition="left"
                labelColSpan={1}
                inputColSpan={3}
                rowSpan={1}
                value={values?.total}
                onChange={(val: any) => handleFieldChange('total', val)}
            />

            <S_Checkbox
                col={11}
                row={1}
                colSpan={2}
                label="Bu azaldılmış dərəcədir"
                labelPosition="right"
                rowSpan={1}
                value={values?.isReducedRate}
                labelStyle={{
                    fontSize: '12px',
                }}
                onChange={(val: any) => handleFieldChange('isReducedRate', val)}
            />
            <GeneratorTableItem
                col={1}
                row={1}
                colSpan={12}
                requestService={null}
                rowSpan={6}
                rows={values}
                navigation="shirket_melumat"
                style={{ backgroundColor: '#fafafa' }}
                onChange={(tableState: any) => {
                    onChange?.(tableState);
                }}
                item={{
                    id: 'table-1',
                    type: 'table',
                    columns,
                    inputProps: {
                        tableConfig: {
                            title: 'isci_esas',
                            showTitle: true,
                            titleRequired: false,
                            titleStyle: {
                                color: '#111',
                                fontSize: '14px',
                                fontWeight: '600',
                            },

                            headerStyle: {
                                backgroundColor: '#f0f0f0',
                                color: '#333',
                                fontWeight: '500',
                                textAlign: 'left',
                                border: true,
                                textWrap: false,
                            },

                            bodyStyle: {
                                backgroundColor: '#ffffff',
                                color: '#222',
                                fontWeight: '400',
                                textAlign: 'left',
                                border: true,
                                textWrap: false,
                            },

                            minRows: 1,
                            maxRows: 0,
                            fixedRows: 0,
                            maxHeight: 300,
                            rowDuplicationRestriction: false,
                        },
                    },
                }}
            />
        </div>
    );
});

export default AccountingTab;
