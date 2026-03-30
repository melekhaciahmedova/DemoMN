import type { Meta, StoryObj } from '@storybook/react';

import Footer from './index';

const meta: Meta<typeof Footer> = {
    title: 'UI/Footer',
    component: Footer,
    tags: ['autodocs'],
    parameters: {
        layout: 'fullscreen',
    },
    argTypes: {
        type: {
            control: 'select',
            options: ['document', 'type-2', 'informational', 'row'],
        },
    },
};

export default meta;
type Story = StoryObj<typeof Footer>;

export const Document: Story = {
    args: {
        type: 'document',
    },
    render: (args) => <Footer {...args} />,
};

export const Type2: Story = {
    args: {
        type: 'type-2',
    },
    render: (args) => <Footer {...args} />,
};

export const Informational: Story = {
    args: {
        type: 'informational',
    },
    render: (args) => <Footer {...args} />,
};

export const Row: Story = {
    args: {
        type: 'row',
    },
    render: (args) => <Footer {...args} />,
};
