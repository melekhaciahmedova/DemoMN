import React from 'react';

import type { Meta, StoryObj } from '@storybook/react';

import { HomeIcon } from '@/shared/icons/index';

import S_Tab from './';

const meta: Meta<typeof S_Tab> = {
    title: 'UI/Tab',
    component: S_Tab,
    tags: ['autodocs'],
    argTypes: {
        onClick: { action: 'clicked' },
        onClose: { action: 'closed' },
    },
};

export default meta;

type Story = StoryObj<typeof S_Tab>;

export const Default: Story = {
    args: {
        label: 'Home',
    },
};

export const Selected: Story = {
    args: {
        label: 'Home',
        selected: true,
    },
};

export const Closable: Story = {
    args: {
        label: 'Əmək haqqı modulu',
        closable: true,
    },
};

export const SelectedClosable: Story = {
    args: {
        label: 'Əmək haqqı modulu',
        selected: true,
        closable: true,
    },
};

export const WithIcon: Story = {
    args: {
        label: 'Home',
        icon: <HomeIcon />,
    },
};

export const IconOnly: Story = {
    args: {
        icon: <HomeIcon />,
    },
};

export const CustomChildren: Story = {
    render: () => (
        <S_Tab selected closable>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <HomeIcon />
                <span>Custom Content</span>
            </div>
        </S_Tab>
    ),
};

export const Interactive: Story = {
    args: {
        label: 'Closable Tab',
        closable: true,
        selected: true,
    },
};
