import { useState } from 'react';

import type { Meta, StoryObj } from '@storybook/react';

import S_Textarea, { I_TextareaProps } from './input-textarea';

const meta: Meta<typeof S_Textarea> = {
    title: 'UI/Textareav2',
    component: S_Textarea,
    tags: ['autodocs'],
    args: {
        label: 'Qeyd',
        placeholder: 'Bir şey yazın...',
        minRows: 2,
        maxRows: 20,
        resizable: false,
        labelPosition: 'top',
        state: 'default',
        description: 'Bu sahəyə istifadəçi qeydlərini yaza bilər.',
    },
    argTypes: {
        label: {
            control: 'text',
            description: 'Textarea-nın yuxarı hissəsində göstərilən etiket mətni.',
            table: { type: { summary: 'string' } },
        },
        placeholder: {
            control: 'text',
            description: 'Textarea boş olduqda istifadəçiyə göstərilən ipucu mətni.',
            table: { type: { summary: 'string' } },
        },
        description: {
            control: 'text',
            description: 'Textarea altında istifadəçiyə kömək edən izahlayıcı mətn.',
            table: { type: { summary: 'string' } },
        },
        labelPosition: {
            control: 'radio',
            options: ['top', 'left'],
            description: 'Label-ın textarea qarşısında yerləşmə istiqamətini təyin edir.',
            table: { type: { summary: `'top' | 'left'` } },
        },
        labelWidth: {
            control: 'number',
            description: 'LabelPosition `left` olduqda label üçün təyin olunan eni (px).',
            table: { type: { summary: 'number' } },
        },
        resizable: {
            control: 'boolean',
            description: 'Textarea-nın ölçüsünün istifadəçi tərəfindən dəyişdirilib-dəyişdirilməyəcəyini təyin edir.',
            table: { type: { summary: 'boolean' } },
        },
        minRows: {
            control: { type: 'number', min: 1, max: 20 },
            description: 'Textarea üçün minimum sətir sayı.',
            table: { type: { summary: 'number' } },
        },
        maxRows: {
            control: { type: 'number', min: 1, max: 20 },
            description: 'Textarea üçün maksimum sətir sayı.',
            table: { type: { summary: 'number' } },
        },
        state: {
            control: 'select',
            options: ['default', 'error', 'success'],
            description: 'Textarea-nın vizual vəziyyətini müəyyən edir.',
            table: { type: { summary: `'default' | 'error' | 'success'` } },
        },
        maxLength: {
            control: 'number',
            description: 'Textarea daxilində icazə verilən maksimum simvol sayı.',
            table: { type: { summary: 'number' } },
        },
        onChange: {
            action: 'onChange',
            description: 'Textarea dəyəri dəyişdikdə çağırılan callback funksiyası.',
            table: { type: { summary: '(value: string) => void' } },
        },
        className: {
            control: false,
            description: 'Əsas konteyner üçün əlavə CSS class (daxili istifadə).',
        },
        labelStyle: {
            control: 'object',
            description: 'Label üçün xüsusi CSS üslubu.',
            table: { type: { summary: 'React.CSSProperties' } },
        },
        inputTextStyle: {
            control: 'object',
            description: 'Textarea üçün xüsusi CSS üslubu.',
            table: { type: { summary: 'React.CSSProperties' } },
        },
    },
};

export default meta;
type Story = StoryObj<typeof S_Textarea>;

export const Default: Story = { args: { label: 'Qeyd', placeholder: 'Bir şey yazın...' } };

export const Resizable: Story = { args: { label: 'Qeyd', placeholder: 'Bir şey yazın...', resizable: true } };

export const LeftLabel: Story = {
    args: { label: 'Qeyd', placeholder: 'Bir şey yazın...', labelPosition: 'left', labelWidth: 30 },
};

export const MinMaxRows: Story = { args: { minRows: 5, maxRows: 10 } };

export const Controlled: Story = {
    render: (args: I_TextareaProps) => {
        const [value, setValue] = useState('');
        return <S_Textarea {...args} value={value} onChange={(e) => setValue(e.target.value)} maxRows={20} />;
    },
};

export const ErrorState: Story = { args: { state: 'error' } };

export const SuccessState: Story = { args: { state: 'success', description: 'Uğurla tamamlandı' } };

export const WithCounter: Story = { args: { maxLength: 100 } };

export const CustomStyles: Story = {
    args: {
        label: 'Xüsusi Textarea',
        placeholder: 'Custom styles',
        description: 'Xüsusi label və textarea üslubları',
        labelStyle: { fontSize: '14px', fontWeight: 600, color: '#0d65ba' },
        inputTextStyle: { fontSize: '15px', color: '#1f2937' },
    },
};
