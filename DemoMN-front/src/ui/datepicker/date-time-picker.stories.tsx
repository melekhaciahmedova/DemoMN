import type { Meta, StoryObj } from '@storybook/react';

import DateTimePicker from './date-time-picker';

const meta: Meta<typeof DateTimePicker> = {
    title: 'UI/DateTimePicker',
    component: DateTimePicker,
    parameters: {
        layout: 'centered',
    },
    tags: ['autodocs'],
    argTypes: {
        label: {
            description: 'İnputun üzərində göstərilən başlıq mətni.',
            control: 'text',
        },
        placeholder: {
            description: 'İnput boş olduqda daxilində görünən köməkçi mətn.',
            control: 'text',
        },
        customSize: {
            control: { type: 'select' },
            options: [24, 28, 32, 36, 44],
            description: 'Komponentin hündürlük ölçüsü',
        },
        labelPosition: {
            control: { type: 'radio' },
            options: ['top', 'left'],
            description: 'Etiketin (label) yerləşməsi',
        },
        error: {
            control: 'text',
            description: 'Xəta mesajı mətni',
        },
        disabled: {
            description: 'Tam qapadılma.',
            control: 'boolean',
        },
        col: {
            description: 'Grid sütununda neçə hüceyrəni əhatə edəcəyini təyin edir.',
            control: 'text',
        },
        row: {
            description: 'Grid sətrində neçə hüceyrəni əhatə edəcəyini təyin edir.',
            control: 'text',
        },
        oneTap: {
            description: 'Seçilən kimi bağlanma.',
            control: 'boolean',
        },
        cleanable: {
            description: 'Təmizləmə düyməsi.',
            control: 'boolean',
        },
        placement: {
            description: 'Təqvim pəncərəsinin açılma istiqaməti.',
            control: 'select',
            options: ['bottomStart', 'bottomEnd', 'topStart', 'topEnd', 'auto'],
        },
    },
};

export default meta;
type Story = StoryObj<typeof DateTimePicker>;

export const Default: Story = {
    args: {
        label: 'Tarix seçin',
        placeholder: 'Seçim edin...',
        customSize: 28,
        labelPosition: 'top',
        error: false,
        oneTap: false,
        cleanable: true,
        disabled: false,
        placement: 'bottomStart',
    },
};

export const LabelOnLeft: Story = {
    args: {
        label: 'Doğum tarixi:',
        labelPosition: 'left',
        placeholder: 'Solda etiket nümunəsi',
        style: { width: 300 },
    },
};

export const WithError: Story = {
    args: {
        label: 'Başlama tarixi',
        error: 'Yanlış tarix formatı daxil edilib',
        placeholder: 'Xəta nümunəsi',
    },
};

export const Sizes: Story = {
    render: (args) => (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <DateTimePicker {...args} customSize={44} label="Böyük (44px)" />
            <DateTimePicker {...args} customSize={32} label="Orta (32px)" />
            <DateTimePicker {...args} customSize={24} label="Kiçik (24px)" />
        </div>
    ),
    args: {
        placeholder: 'Ölçü ',
    },
};
