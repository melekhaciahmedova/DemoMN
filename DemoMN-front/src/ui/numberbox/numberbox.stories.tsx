import React, { useState } from 'react';

import { Meta, StoryObj } from '@storybook/react';

import NumberBox, { I_NumberBoxProps } from './index';

const meta: Meta<typeof NumberBox> = {
    title: 'UI/NumberBox',
    component: NumberBox,
    tags: ['autodocs'],
    args: {
        disabled: false,
        useGrouping: false,
        groupSeparator: ' ',
        numberType: 'decimal',
        decimalLimit: 2,
        value: '',
        col: 0,
        row: 0,
        labelPosition: 'top',
    },
    parameters: {
        controls: { expanded: true },
        docs: {
            description: {
                component:
                    'NumberBox — yalnız rəqəmsal input üçün nəzərdə tutulmuş komponentdir. ' +
                    'Tam ədəd və onluq ədəd dəstəyi, minlik ayırıcı (grouping), onluq limit və real-time formatlama imkanları mövcuddur.',
            },
        },
    },
    argTypes: {
        value: {
            description:
                'Input-un cari dəyəri. `number` və ya `string` qəbul edir. ' +
                'Vergüllü ədədlər üçün `string` istifadəsi tövsiyə olunur.',
            control: 'text',
        },
        numberType: {
            description:
                'Daxil edilən ədədin tipi. `integer` yalnız tam ədədə icazə verir, ' +
                '`decimal` isə onluq hissəyə imkan yaradır.',
            control: { type: 'radio' },
            options: ['integer', 'decimal'],
        },
        useGrouping: {
            description: 'Minlik ayırıcının (məsələn: 1 000 000) aktiv olub-olmamasını təyin edir.',
            control: 'boolean',
        },
        groupSeparator: {
            description: 'Minlik ayırıcı simvolu. Boşluq (` `) və ya nöqtə (`.`) istifadə edilə bilər.',
            control: { type: 'radio' },
            options: [' ', '.'],
        },
        decimalLimit: {
            description:
                'Onluq hissədə icazə verilən maksimum rəqəm sayı. ' +
                'Yalnız `numberType="decimal"` olduqda tətbiq edilir.',
            control: { type: 'number', min: 0, max: 6 },
        },
        onNumberChange: {
            description:
                'Dəyər dəyişdikdə çağırılır və **format edilmiş rəqəmi** (`number | null`) qaytarır. ' +
                'Form state-ləri idarə etmək üçün istifadə olunur.',
            action: 'number changed',
        },
        disabled: {
            description: 'Input-un deaktiv (read-only) vəziyyətdə olub-olmamasını müəyyən edir.',
            control: 'boolean',
        },
        placeholder: {
            description: 'Input boş olduqda göstərilən köməkçi mətn.',
            control: 'text',
        },
        onChangeInput: {
            description:
                '`S_Input` komponentindən gələn daxili `onChange` handler. ' + 'Adətən birbaşa istifadə olunmur.',
        },
        col: {
            description: 'Grid sütununda neçə hüceyrəni əhatə edəcəyini təyin edir.',
            control: 'text',
        },
        row: {
            description: 'Grid sətrində neçə hüceyrəni əhatə edəcəyini təyin edir.',
            control: 'text',
        },
    },
};

export default meta;

type Story = StoryObj<typeof NumberBox>;

const NumberBoxTemplate = (args: I_NumberBoxProps) => {
    const [value, setValue] = useState<number | string | undefined>(args.value);

    return (
        <NumberBox
            {...args}
            value={value}
            onNumberChange={(val) => {
                setValue(val ?? '');
                console.log('onNumberChange:', val);
            }}
        />
    );
};

export const Default: Story = {
    render: (args) => <NumberBoxTemplate {...args} />,
    args: {
        value: '',
        placeholder: 'Rəqəm daxil edin',
    },
};

export const IntegerOnly: Story = {
    render: (args) => <NumberBoxTemplate {...args} />,
    args: {
        value: 12345,
        numberType: 'integer',
        placeholder: 'Yalnız tam ədəd',
    },
};

export const DecimalWithLimit: Story = {
    render: (args) => <NumberBoxTemplate {...args} />,
    args: {
        value: '123,45',
        numberType: 'decimal',
        decimalLimit: 2,
        placeholder: 'Vergüllü ədəd (2 rəqəm)',
    },
};

export const GroupedThousands: Story = {
    render: (args) => <NumberBoxTemplate {...args} />,
    args: {
        value: 1234567,
        useGrouping: true,
        groupSeparator: ' ',
        placeholder: 'Minlik ayırıcı ilə',
    },
};

export const GroupedWithDecimal: Story = {
    render: (args) => <NumberBoxTemplate {...args} />,
    args: {
        value: '1234567,89',
        useGrouping: true,
        groupSeparator: ' ',
        numberType: 'decimal',
        decimalLimit: 2,
        placeholder: 'Minlik + onluq',
    },
};

export const Disabled: Story = {
    args: {
        value: 1000,
        disabled: true,
    },
};
