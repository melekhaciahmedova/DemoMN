import React, { forwardRef } from 'react';

import styles from '@/app/main.module.css';

import { TabRef } from '@/modules/departament/types/tab-ref';

import { S_Input, S_NumberBox } from '@/ui';
import GeneratorTableItem from '@/ui/generatorTable';

interface AddressesTabProps {
    values: {
        legalAddress: string;
        actualAddress: string;
        phone: string;
        faks: string;
        email: string;
        postalCode: string;
        code: string;
        usersTable: any;
    };
    onChange: (vals: any) => void;
    errors: Record<string, string[]>;
}

const AddressesTab = forwardRef<TabRef, AddressesTabProps>(({ values, onChange, errors }, ref) => {
    const handleFieldChange = (name: string, value: any) => {
        const extracted = value?.target ? value.target.value : value;
        onChange({ ...values, [name]: extracted });
    };

    const handleTableChange = (tableValue: any) => {
        console.log(tableValue, 'sssss');
        onChange({
            ...values,
            usersTable: tableValue,
        });
    };

    return (
        <div className={styles.wrapper}>
            <S_Input
                col={1}
                row={1}
                label="Hüquqi ünvan"
                hasLabel
                labelPosition="left"
                labelColSpan={1}
                inputColSpan={4}
                errorText={errors?.legalAddress?.[0]}
                value={values?.legalAddress || ''}
                onChange={(val: any) => handleFieldChange('legalAddress', val)}
            />

            <S_Input
                col={1}
                row={2}
                label="Faktiki ünvan"
                hasLabel
                labelPosition="left"
                labelColSpan={1}
                inputColSpan={4}
                placeholder="Bakı şəhəri Cavadxan 13"
                value={values?.actualAddress || ''}
                onChange={(val: any) => handleFieldChange('actualAddress', val)}
            />

            <S_NumberBox
                col={1}
                row={3}
                label="Telefon"
                hasLabel
                labelPosition="left"
                labelColSpan={1}
                inputColSpan={4}
                placeholder="+994 12 526 94 59"
                value={values?.phone || ''}
                onChange={(val: any) => handleFieldChange('phone', val)}
            />

            <S_Input
                col={1}
                row={4}
                label="Faks"
                hasLabel
                labelPosition="left"
                labelColSpan={1}
                inputColSpan={4}
                value={values?.faks || ''}
                errorText={errors?.Faks?.[0]}
                onChange={(val: any) => handleFieldChange('faks', val)}
            />

            <S_Input
                col={7}
                row={1}
                label="Elektron poçt"
                hasLabel
                labelPosition="left"
                labelColSpan={1}
                inputColSpan={4}
                value={values?.email || ''}
                errorText={errors?.Email?.[0]}
                onChange={(val: any) => handleFieldChange('email', val)}
            />

            <S_Input
                col={7}
                row={2}
                label="Poçt ünvanı"
                hasLabel
                labelPosition="left"
                labelColSpan={1}
                inputColSpan={4}
                value={values?.postalCode || ''}
                errorText={errors?.PostalCode?.[0]}
                onChange={(val: any) => handleFieldChange('postalCode', val)}
            />

            <S_Input
                col={7}
                row={3}
                label="Kod"
                hasLabel
                labelPosition="left"
                labelColSpan={1}
                inputColSpan={5}
                value={values?.code || ''}
                errorText={errors?.code?.[0]}
                onChange={(val: any) => handleFieldChange('code', val)}
            />

            <GeneratorTableItem
                col={7}
                row={3}
                colSpan={6}
                rowSpan={5}
                onChange={handleTableChange}
                style={{ backgroundColor: '#fafafa' }}
                item={{
                    id: 'table-1',
                    type: 'table',
                    inputProps: {
                        tableConfig: {
                            title: 'İstifadəçilər',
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

                        columns: [
                            {
                                id: 'name',
                                title: 'Adı',
                                type: 'textbox',
                                gridWidth: 1,
                                required: false,
                                minLength: '',
                                maxLength: '',
                                pattern: '',
                            },
                            {
                                id: 'surname',
                                title: 'Soyadı',
                                type: 'textbox',
                                gridWidth: 1,
                                required: false,
                                minLength: '',
                                maxLength: '',
                                pattern: '',
                            },
                        ],

                        rows: [
                            {
                                id: 'row-1',
                                name: { value: 'RENA' },
                                surname: { value: 'QULIYEVA' },
                            },
                            {
                                id: 'row-2',
                                name: { value: 'AYTAC' },
                                surname: { value: 'EBILOVA' },
                            },
                        ],
                    },
                }}
            />
        </div>
    );
});

export default AddressesTab;
