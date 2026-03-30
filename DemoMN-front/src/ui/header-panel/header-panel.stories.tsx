import type { Meta, StoryObj } from '@storybook/react';

import HeaderPanel from './';

const meta: Meta<typeof HeaderPanel> = {
    title: 'UI/HeaderPanel',
    component: HeaderPanel,
    tags: ['autodocs'],
    parameters: {
        docs: {
            description: {
                component: 'HeaderPanel – ikon və label-dən ibarət kliklənə bilən başlıq panelidir. ',
            },
        },
    },
    argTypes: {
        label: {
            description: 'Panel üzərində göstərilən mətn',
            control: { type: 'text' },
        },
        iconState: {
            description: 'İkonun və panelin vizual vəziyyəti',
            control: { type: 'radio' },
            options: ['default', 'selected'],
        },
        onClick: {
            description: 'Panel kliklənəndə çağırılan callback',
            action: 'clicked',
        },
    },
};

export default meta;

type Story = StoryObj<typeof HeaderPanel>;

export const Default: Story = {
    args: {
        label: 'Müəssisənin strukturu',
        iconState: 'default',
    },
};

export const Selected: Story = {
    args: {
        label: 'İmza hüququ olan şəxslər',
        iconState: 'selected',
    },
};
