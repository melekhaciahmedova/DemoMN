import React, { useState } from 'react';

import { Meta, StoryObj } from '@storybook/react';

import MoneyBox, { I_MoneyBoxProps } from './index';

const meta: Meta<typeof MoneyBox> = {
    title: 'UI/MoneyBox',
    component: MoneyBox,
    tags: ['autodocs'],
    args: {
        disabled: false,
        useGrouping: true,
        groupSeparator: ' ',
        numberType: 'decimal',
        decimalLimit: 2,
        value: '',
        showCurrency: true,
        currency: 'AZN',
        label: 'Moneybox',
        placeholder: '00,00',
        labelPosition: 'top',
        size: '28',
    },
    parameters: {
        controls: { expanded: true },
        docs: {
            description: {
                component:
                    'MoneyBox — məbləğ və maliyyə göstəriciləri üçün nəzərdə tutulmuş rəqəmsal inputdur. ' +
                    'NumberBox-un bütün xüsusiyyətlərinə malikdir və əlavə olaraq sağ tərəfdə sabit valyuta simvolu göstərir.',
            },
        },
    },
    argTypes: {
        label: {
            description: ' Başlıq (üst yazı)',
            type: 'string',
        },
        labelPosition: {
            options: ['left', 'top'],
            control: { type: 'inline-radio' },
            description:
                'Label-in checkbox-a nisbətən yerləşməsini təyin edir. `left` olduqda label solda, `right` olduqda sağda göstərilir.',
        },
        showCurrency: {
            description: 'Valyuta simvolunun (ikonun) görünüb-görünməməsini təyin edir.',
            control: 'boolean',
        },
        currency: {
            description:
                'Göstəriləcək valyuta tipi. Hazırda AZN, USD, EUR, TRY, RUB dəstəklənir. ' +
                'Fərqli bir mətn də daxil edilə bilər.',
            control: { type: 'select' },
            options: ['AZN', 'USD', 'EUR', 'TRY', 'RUB'],
        },
        value: {
            description: 'Məbləğ dəyəri. Real rəqəm (number) və ya formatlı string qəbul edir.',
            control: 'text',
        },
        numberType: {
            description: 'Ədədin növü: integer (tam məbləğ), decimal (qəpik/sent ilə).',
            control: { type: 'radio' },
            options: ['integer', 'decimal'],
        },
        useGrouping: {
            description: 'Məbləğin minliklərə (məs: 1 250,00) ayrılmasını aktivləşdirir.',
            control: 'boolean',
        },
        groupSeparator: {
            description: 'Minlikləri ayıran simvol: Boşluq və ya Nöqtə.',
            control: { type: 'radio' },
            options: [' ', '.'],
        },
        decimalLimit: {
            description: 'Vergüldən sonrakı rəqəm sayı (Qəpik hissəsi).',
            control: { type: 'number', min: 0, max: 4 },
        },
        onNumberChange: {
            description: 'Məbləğ dəyişdikdə təmiz rəqəm qaytaran funksiya.',
            action: 'money changed',
        },
        size: {
            description: 'Input-un hündürlüyünü təyin edən ölçü.',
            control: 'select',
            options: ['24', '28', '32', '36', '44', '48', '52'],
        },
        col: {
            description: 'Grid sütununda neçə hüceyrəni əhatə edəcəyini təyin edir.',
            control: 'text',
        },
        row: {
            description: 'Grid sətrində neçə hüceyrəni əhatə edəcəyini təyin edir.',
            control: 'text',
        },
        placeholder: {
            description: 'Input boş olduqda göstərilən köməkçi mətn.',
            control: 'text',
        },
    },
};

export default meta;

type Story = StoryObj<typeof MoneyBox>;

const MoneyBoxTemplate = (args: I_MoneyBoxProps) => {
    const [value, setValue] = useState<number | string | undefined>(args.value);

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <MoneyBox
                {...args}
                value={value}
                onNumberChange={(val) => {
                    setValue(val ?? '');
                }}
            />
        </div>
    );
};

export const Default: Story = {
    render: (args) => <MoneyBoxTemplate {...args} />,
    args: {
        label: 'Məbləğ',
        placeholder: '0,00',
    },
};

export const USD_Format: Story = {
    render: (args) => <MoneyBoxTemplate {...args} />,
    args: {
        label: 'Qiymət (USD)',
        currency: 'USD',
        groupSeparator: '.',
        value: 1500,
        placeholder: '0.00',
    },
};

export const IntegerOnly: Story = {
    render: (args) => <MoneyBoxTemplate {...args} />,
    args: {
        label: 'Tam Məbləğ',
        numberType: 'integer',
        currency: 'TRY',
        value: 500,
    },
};

export const WithoutCurrency: Story = {
    render: (args) => <MoneyBoxTemplate {...args} />,
    args: {
        label: 'İkonsuz Məbləğ',
        showCurrency: false,
    },
};
