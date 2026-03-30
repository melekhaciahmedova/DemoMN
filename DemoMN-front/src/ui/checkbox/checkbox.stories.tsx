import React, { useEffect, useState } from 'react';

import type { Meta, StoryObj } from '@storybook/react';

import S_Checkbox from './index';

const meta: Meta<typeof S_Checkbox> = {
    title: 'UI/Checkbox',
    component: S_Checkbox,
    tags: ['autodocs'],
    parameters: {
        layout: 'padded',
    },
    argTypes: {
        size: {
            options: ['14', '16', '20'],
            control: { type: 'inline-radio' },
            description: 'Checkbox-un ölçüsünü təyin edir. `14`, `16` və `20` kimi ölçülər mövcuddur.',
            table: {
                type: { summary: `'14' | '16' | '20'` },
                defaultValue: { summary: '16' },
            },
        },

        checked: {
            control: 'boolean',
            description: 'Checkbox-un seçilmiş olub-olmadığını göstərir. `true` olduqda checkbox işarələnir.',
            table: {
                type: { summary: 'boolean' },
                defaultValue: { summary: 'false' },
            },
        },

        indeterminate: {
            control: 'boolean',
            description:
                'Checkbox-un “indeterminate” (qismən seçilmiş) vəziyyətini aktiv edir. Bu, adətən “hamısı seçilib” və “heç biri seçilməyib” kimi halların arasında istifadə olunur.',
            table: {
                type: { summary: 'boolean' },
                defaultValue: { summary: 'false' },
            },
        },

        disabled: {
            control: 'boolean',
            description: 'Checkbox-u deaktiv edir. `true` olduqda checkbox kliklənməz və boz rəngdə görünür.',
            table: {
                type: { summary: 'boolean' },
                defaultValue: { summary: 'false' },
            },
        },

        label: {
            control: 'text',
            description:
                'Checkbox-un yanında görünən yazı (etiket). İstəyə bağlıdır və istifadəçiyə seçim məzmununu izah edir.',
            table: {
                type: { summary: 'string' },
            },
        },

        labelPosition: {
            options: ['left', 'right'],
            control: { type: 'inline-radio' },
            description:
                'Label-in checkbox-a nisbətən yerləşməsini təyin edir. `left` olduqda label solda, `right` olduqda sağda göstərilir.',
            table: {
                type: { summary: `'left' | 'right'` },
                defaultValue: { summary: 'right' },
            },
        },

        labelWidth: {
            control: 'text',
            description:
                'Label üçün genişlik təyin edir. Məsələn `120px` yazılsa label həmin genişlikdə məhdudlaşır və overflow olarsa tooltip açılır.',
            table: {
                type: { summary: 'string' },
                defaultValue: { summary: 'auto' },
            },
        },

        labelStyle: {
            control: 'object',
            description:
                'Label-in stilini inline CSS obyekt kimi dəyişmək üçün istifadə olunur. Məsələn font ölçüsü, rəng, background və s.',
            table: {
                type: { summary: 'React.CSSProperties' },
            },
        },

        onCheckedChange: {
            action: 'checked-change',
            description:
                'Checkbox-un state-i dəyişəndə çağırılan callback funksiyasıdır. `e.checked` ilə yeni state-ə çıxış əldə edilir.',
            table: {
                type: { summary: '(e: { checked: boolean | "indeterminate" }) => void' },
            },
        },
    },

    args: {
        label: 'Checkbox label',
        size: '16',
        checked: false,
        indeterminate: false,
        disabled: false,
        labelPosition: 'right',
        labelWidth: 'auto',
    },
};

export default meta;
type Story = StoryObj<typeof S_Checkbox>;

export const Default: Story = {
    render: (args, { updateArgs }) => {
        const [checked, setChecked] = useState<boolean>(!!args.checked);
        const [indeterminate, setIndeterminate] = useState<boolean>(!!args.indeterminate);

        useEffect(() => setChecked(!!args.checked), [args.checked]);
        useEffect(() => setIndeterminate(!!args.indeterminate), [args.indeterminate]);

        return (
            <S_Checkbox
                {...args}
                checked={checked}
                indeterminate={indeterminate}
                onCheckedChange={(e) => {
                    if (e.checked === 'indeterminate') {
                        setIndeterminate(true);
                        setChecked(false);
                        updateArgs({ indeterminate: true, checked: false });
                    } else {
                        setIndeterminate(false);
                        setChecked(!!e.checked);
                        updateArgs({ indeterminate: false, checked: !!e.checked });
                    }
                }}
            />
        );
    },
};

export const Indeterminate: Story = {
    args: {
        label: 'Indeterminate checkbox',
        indeterminate: true,
        checked: false,
    },
    render: (args, { updateArgs }) => {
        const [checked, setChecked] = useState(false);
        const [indeterminate, setIndeterminate] = useState(true);

        return (
            <S_Checkbox
                {...args}
                checked={checked}
                indeterminate={indeterminate}
                onCheckedChange={(e) => {
                    setIndeterminate(false);
                    setChecked(!!e.checked);
                    updateArgs({
                        indeterminate: false,
                        checked: !!e.checked,
                    });
                }}
            />
        );
    },
};

export const LabelPositions: Story = {
    render: (args) => (
        <div style={{ display: 'flex', gap: 8 }}>
            <S_Checkbox {...args} label="Label Left" labelPosition="left" />
            <S_Checkbox {...args} label="Label Right" labelPosition="right" />
        </div>
    ),
};

export const LabelOverflowWithTooltip: Story = {
    args: {
        label: 'Bu çox uzun label-dir və tooltip açılmalıdır',
        labelWidth: '120px',
    },
};

export const Sizes: Story = {
    render: (args) => (
        <div style={{ display: 'flex', gap: 12 }}>
            <S_Checkbox {...args} size="14" label="Size 14" />
            <S_Checkbox {...args} size="16" label="Size 16" />
            <S_Checkbox {...args} size="20" label="Size 20" />
        </div>
    ),
};

export const Disabled: Story = {
    render: (args) => (
        <div style={{ display: 'flex', gap: 12 }}>
            <S_Checkbox {...args} disabled label="Disabled unchecked" />
            <S_Checkbox {...args} disabled checked label="Disabled checked" />
        </div>
    ),
};

export const CustomLabelStyle: Story = {
    args: {
        label: 'Styled label',
        labelStyle: {
            fontSize: '14px',
            fontWeight: 600,
            color: '#0D3CAF',
            backgroundColor: '#EEF2FF',
        },
    },
};
