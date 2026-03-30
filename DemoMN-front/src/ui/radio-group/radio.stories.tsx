import React, { useEffect, useState } from 'react';

import type { Meta, StoryObj } from '@storybook/react';

import S_RadioGroup, { type RadioGroupSize } from '.';

type TComp = typeof S_RadioGroup;

const meta: Meta<TComp> = {
    title: 'UI/RadioGroup',
    component: S_RadioGroup,
    tags: ['autodocs'],
    parameters: {
        layout: 'padded',
    },
    argTypes: {
        label: {
            control: 'text',
            description:
                'RadioGroup üçün başlıq (üst yazı). İstəyə bağlıdır və qrupun nəyi ifadə etdiyini istifadəçiyə açıqlamaq üçün istifadə olunur.',
            table: {
                type: { summary: 'string' },
            },
        },

        orientation: {
            control: { type: 'inline-radio' },
            options: ['vertical', 'horizontal'],
            description:
                'Radio elementlərin yerləşmə istiqamətini müəyyən edir. `vertical` olduqda elementlər alt-alta, `horizontal` olduqda yan-yana düzülür.',
            table: {
                type: { summary: `'vertical' | 'horizontal'` },
                defaultValue: { summary: 'vertical' },
            },
        },

        size: {
            control: { type: 'inline-radio' },
            options: ['14', '16', '20'] as RadioGroupSize[],
            description:
                'Radio item-lərin ölçüsünü təyin edir. Bu dəyər CSS modulunda `data-size` atributu üzərindən stilə təsir edir.',
            table: {
                type: { summary: `'14' | '16' | '20'` },
                defaultValue: { summary: '16' },
            },
        },

        groupData: {
            control: 'object',
            description:
                'RadioGroup daxilində göstəriləcək item-lər. `string[]` və ya obyekt formatında verilə bilər. Obyekt formatında `id` və ya `value`, `label` və opsional olaraq `disabled` qəbul edir.',
            table: {
                type: {
                    summary:
                        'Array<string | { id?: string | number; value?: string | number; label: string; disabled?: boolean }>',
                },
            },
        },

        value: {
            control: 'object',
            description:
                'Seçilmiş dəyərlərin siyahısı. Bu komponent checkbox-lar üzərində qurulduğu üçün multi-select (bir neçə seçim) dəstəklənir. Kontrollü istifadə üçün `onValueChange` ilə birlikdə işlədilməlidir.',
            table: {
                type: { summary: 'string[]' },
            },
        },

        defaultValue: {
            control: 'object',
            description: 'Uncontrolled istifadə üçün başlanğıc dəyərlər. `value` verilmədikdə istifadə olunur.',
            table: {
                type: { summary: 'string[]' },
            },
        },

        disabled: {
            control: 'boolean',
            description:
                'Bütün RadioGroup-u deaktiv edir. `true` olduqda bütün item-lər deaktiv vəziyyətdə göstərilir.',
            table: {
                type: { summary: 'boolean' },
                defaultValue: { summary: 'false' },
            },
        },

        onValueChange: {
            action: 'onValueChange',
            description:
                'Seçim dəyişdikdə çağırılan callback funksiyasıdır. Funksiya seçilmiş dəyərlərin yeni massivini (`string[]`) parametr olaraq qaytarır.',
            table: {
                type: { summary: '(values: string[]) => void' },
            },
        },

        className: {
            control: false,
            description: 'Xarici CSS class vermək üçün istifadə olunur. Storybook controls-da deaktiv edilib.',
        },
    },

    args: {
        label: 'Seçim edin',
        orientation: 'vertical',
        size: '16',
        groupData: ['Bir', 'İki', 'Üç'],
        value: undefined,
        defaultValue: [],
        disabled: false,
    },
};

export default meta;
type Story = StoryObj<TComp>;

// ===============================
// Default (Uncontrolled)
// ===============================
export const Default: Story = {
    args: {
        label: 'Seçim edin',
        groupData: ['Bir', 'İki', 'Üç'],
        defaultValue: ['İki'],
    },
};

// ===============================
// Horizontal layout
// ===============================
export const Horizontal: Story = {
    args: {
        orientation: 'horizontal',
    },
};

// ===============================
// Object-based items (id)
// ===============================
export const WithObjects: Story = {
    args: {
        label: 'ID ilə obyektlər',
        groupData: [
            { id: 1, label: 'Bir' },
            { id: 2, label: 'İki' },
            { id: 3, label: 'Üç' },
        ],
    },
};

// ===============================
// Object-based items (value)
// ===============================
export const WithValueKey: Story = {
    args: {
        label: '`value` açarı ilə obyektlər',
        groupData: [
            { value: 'a', label: 'Alpha' },
            { value: 'b', label: 'Beta' },
            { value: 'g', label: 'Gamma' },
        ],
    },
};

// ===============================
// Disabled items
// ===============================
export const DisabledItems: Story = {
    args: {
        label: 'Bəzi seçimlər deaktivdir',
        groupData: [
            { value: '1', label: 'Aktiv 1' },
            { value: '2', label: 'Deaktiv', disabled: true },
            { value: '3', label: 'Deaktiv', disabled: true },
            { value: '4', label: 'Aktiv 2' },
        ],
        defaultValue: ['2'],
    },
};

// ===============================
// Group disabled
// ===============================
export const GroupDisabled: Story = {
    args: {
        label: 'Bütün qrup deaktivdir',
        disabled: true,
        defaultValue: ['Bir'],
    },
};

// ===============================
// Sizes
// ===============================
export const Sizes: Story = {
    render: (args) => (
        <div style={{ display: 'grid', gap: 16 }}>
            <S_RadioGroup {...args} size="14" label="Ölçü 14" groupData={['A', 'B']} />
            <S_RadioGroup {...args} size="16" label="Ölçü 16" groupData={['A', 'B']} />
            <S_RadioGroup {...args} size="20" label="Ölçü 20" groupData={['A', 'B']} />
        </div>
    ),
};

// ===============================
// Controlled usage
// ===============================
export const Controlled: Story = {
    render: (args, { updateArgs }) => {
        const [values, setValues] = useState<string[]>(args.value ?? []);

        useEffect(() => {
            setValues(args.value ?? []);
        }, [args.value]);

        return (
            <S_RadioGroup
                {...args}
                label="Kontrollü nümunə"
                value={values}
                groupData={[
                    { value: '1', label: 'Bir' },
                    { value: '2', label: 'İki' },
                    { value: '3', label: 'Üç' },
                ]}
                onValueChange={(next) => {
                    setValues(next);
                    updateArgs({ value: next });
                }}
            />
        );
    },
};
