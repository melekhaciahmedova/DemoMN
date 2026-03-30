import React, { useState } from 'react';

import type { Meta, StoryObj } from '@storybook/react';

import Calculator from './index';

const meta: Meta<typeof Calculator> = {
    title: 'UI/Calculator',
    component: Calculator,
    tags: ['autodocs'],
    parameters: {
        docs: {
            description: {
                component: 'Kalkulyator komponenti',
            },
        },
    },
    argTypes: {
        value: {
            control: 'text',
            description: 'İdarə olunan rejim üçün cari dəyər. Verildiyi zaman daxili vəziyyət istifadə edilmir.',
        },
        defaultValue: {
            control: 'text',
            description: 'İdarə olunmayan rejim üçün ilkin dəyər. Standart olaraq "0"-dir.',
        },
        disabled: {
            control: 'boolean',
            description: 'Bütün düymələri və klaviatura qarşılıqlı təsirini deaktivləşdirir.',
        },
        onChange: {
            action: 'onChange',
            description: 'Dəyər hər dəyişdikdə çağırılır.',
        },
        onSubmit: {
            action: 'onSubmit',
            description: 'OK düyməsi basıldıqda nəticəni qaytarır',
        },
        className: {
            control: false,
            description: 'Stil vermə üçün ehtiyaca uyğun  xüsusi sinif adı.',
        },
    },
};

export default meta;
type Story = StoryObj<typeof Calculator>;

export const Default: Story = {
    args: {
        defaultValue: '0',
        disabled: false,
    },
};

export const Controlled: Story = {
    render: (args) => {
        const [value, setValue] = useState('123');

        return (
            <Calculator
                {...args}
                value={value}
                onChange={(val) => {
                    setValue(val);
                    args.onChange?.(val);
                }}
                onSubmit={(val) => {
                    alert(`Submitted value: ${val}`);
                    args.onSubmit?.(val);
                }}
            />
        );
    },
};

export const Disabled: Story = {
    args: {
        defaultValue: '999',
        disabled: true,
    },
};
