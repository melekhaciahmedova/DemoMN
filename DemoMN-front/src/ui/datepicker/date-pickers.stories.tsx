import React from 'react';

import type { Meta, StoryObj } from '@storybook/react';

import CustomDatePicker from './date-picker';
import CustomDateRangePicker from './date-range-picker';

const meta: Meta = {
    title: 'UI/DatePickers',
    tags: ['autodocs'],
    parameters: {
        layout: 'padded',
    },
    argTypes: {
        label: {
            description: 'İnputun üzərində göstərilən başlıq mətni.',
            control: 'text',
        },
        labelPosition: {
            description: 'Başlıq mətni ilə input arasındakı mövqe.',
            control: 'select',
            options: ['top', 'left'],
        },
        placeholder: {
            description: 'İnput boş olduqda daxilində görünən köməkçi mətn.',
            control: 'text',
        },
        error: {
            description: 'Xəta mesajı. Mesaj daxil edildikdə çərçivə qırmızı rəngə boyanır.',
            control: 'text',
        },
        customSize: {
            description: 'İnputun hündürlüyü (px ilə).',
            control: 'select',
            options: [24, 28, 32, 36, 44],
        },
        format: {
            description: 'Tarixin vizual formatı.',
            control: 'select',
            options: ['dd.MM.yyyy', 'yyyy-MM-dd'],
        },
        placement: {
            description: 'Təqvim pəncərəsinin açılma istiqaməti.',
            control: 'select',
            options: ['bottomStart', 'bottomEnd', 'topStart', 'topEnd', 'auto'],
        },
        oneTap: {
            description: 'Seçilən kimi bağlanma.',
            control: 'boolean',
        },
        cleanable: {
            description: 'Təmizləmə düyməsi.',
            control: 'boolean',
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
    },
};

export default meta;

export const SingleWithTime: StoryObj<typeof CustomDatePicker> = {
    render: (args) => (
        <div style={{ width: 300 }}>
            <CustomDatePicker {...args} />
        </div>
    ),
    args: {
        label: 'Tarix və Saat',
        placeholder: 'Tarix və saat seçin',
        format: 'dd.MM.yyyy',
        customSize: 28,
        oneTap: false,
        error: false,
        cleanable: true,
        labelPosition: 'top',
        disabled: false,
        placement: 'bottomStart',
    },
};

export const RangeWithTime: StoryObj<typeof CustomDateRangePicker> = {
    render: (args) => (
        <div style={{ width: 450 }}>
            <CustomDateRangePicker {...args} />
        </div>
    ),
    args: {
        label: 'Tarix və Saat İntervalı',
        placeholder: 'Başlanğıc - Bitmə',
        format: 'dd.MM.yyyy',
        customSize: 28,
        character: ' ~ ',
        error: false,
        oneTap: false,
        cleanable: true,
        labelPosition: 'top',
    },
};
