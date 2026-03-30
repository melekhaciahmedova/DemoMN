import type { Meta, StoryObj } from '@storybook/react';

import CustomTimePicker from './index';

const meta: Meta<typeof CustomTimePicker> = {
    title: 'UI/TimePicker',
    component: CustomTimePicker,
    parameters: {
        layout: 'centered',
    },
    tags: ['autodocs'],
    argTypes: {
        label: {
            description: 'İnputun üzərindəki başlıq mətni.',
            control: 'text',
        },
        labelPosition: {
            description: 'Başlıq mətni ilə input arasındakı mövqe.',
            control: 'select',
            options: ['top', 'left'],
        },
        error: {
            description: 'Xəta mesajı mətni.',
            control: 'text',
        },
        placeholder: {
            description: 'İnput boş olduqda daxilində görünən köməkçi mətn.',
            control: 'text',
        },
        disabled: {
            description: 'Tam qapadılma.',
            control: 'boolean',
        },
        customSize: {
            description: 'İnputun hündürlüyü (px ilə).',
            control: 'select',
            options: [24, 28, 32, 36, 44],
        },
        placement: {
            description: 'Saat pəncərəsinin açılma istiqaməti.',
            control: 'select',
            options: [
                'bottomStart',
                'bottomEnd',
                'topStart',
                'topEnd',
                'leftStart',
                'leftEnd',
                'rightStart',
                'rightEnd',
            ],
        },
        cleanable: {
            description: 'Dəyəri təmizləmək üçün "X" düyməsi.',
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
    },
};

export default meta;
type Story = StoryObj<typeof CustomTimePicker>;

export const Default: Story = {
    args: {
        label: 'Tarix seçin',
        placeholder: 'Seçim edin...',
        customSize: 28,
        labelPosition: 'top',
        error: false,
        cleanable: true,
        disabled: false,
        placement: 'bottomStart',
    },
};
