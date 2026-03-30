import React, { useState } from 'react';

import type { Meta, StoryObj } from '@storybook/react';

import StatusList, { StatusVariant } from './index';

const meta: Meta<typeof StatusList> = {
    title: 'UI/StatusList',
    component: StatusList,
    tags: ['autodocs'],
    argTypes: {
        label: {
            control: 'text',
            description: 'Checkbox-un yanında göstərilən əsas mətn',
        },
        description: {
            control: 'text',
            description: "Yalnız infoType='multiline' olduqda göstərilən əlavə açıqlama mətni",
        },
        checked: {
            control: 'boolean',
            description: 'Checkbox-un seçili (checked) vəziyyəti',
        },
        infoType: {
            control: { type: 'radio' },
            options: ['single', 'multiline'],
        },
        variant: {
            control: { type: 'select' },
            options: ['default', 'info', 'success', 'warning', 'error'] as StatusVariant[],
        },
        disabled: {
            control: 'boolean',
        },
    },
};

export default meta;

type Story = StoryObj<typeof StatusList>;

const Template = (args: any) => {
    const [checked, setChecked] = useState(args.checked ?? false);

    return (
        <StatusList
            {...args}
            checked={checked}
            onCheckedChange={setChecked}
            action={{
                label: 'Action',
                onClick: () => alert('Action klikləndi'),
            }}
        />
    );
};

export const Default: Story = {
    render: (args) => <Template {...args} />,
    args: {
        label: 'Bu bir status item-dir',
        variant: 'default',
    },
};
export const Info: Story = {
    render: (args) => <Template {...args} />,
    args: {
        label: 'Info status',
        variant: 'info',
    },
};

export const Success: Story = {
    render: (args) => <Template {...args} />,
    args: {
        label: 'Success status',
        variant: 'success',
    },
};

export const Warning: Story = {
    render: (args) => <Template {...args} />,
    args: {
        label: 'Warning status',
        variant: 'warning',
    },
};

export const Error: Story = {
    render: (args) => <Template {...args} />,
    args: {
        label: 'Error status',
        variant: 'error',
    },
};

export const Multiline: Story = {
    render: (args) => (
        <Template
            {...args}
            label="Multiline status"
            infoType="multiline"
            description="Bu multiline açıqlamadır. Mətn uzun olduqda avtomatik alt-alta düzülür."
        />
    ),
};

export const Disabled: Story = {
    render: (args) => <Template {...args} label="Disabled status" disabled checked />,
};
