import { useState } from 'react';

import type { Meta, StoryObj } from '@storybook/react';

import S_Accordion from './index';

const meta: Meta<typeof S_Accordion> = {
    title: 'UI/Accordion',
    component: S_Accordion,
    tags: ['autodocs'],
    argTypes: {
        title: {
            control: 'text',
            description: 'Accordion-un başlıq hissəsində göstərilən mətn və ya ReactNode.',
        },
        children: {
            control: 'text',
            description: 'Accordion açıldıqda göstərilən əsas məzmun.',
        },
        defaultOpen: {
            control: 'boolean',
            description: 'Accordion-un ilkin olaraq açıq olub-olmamasını təyin edir (uncontrolled rejim).',
        },
        open: {
            control: 'boolean',
            description: 'Accordion-un açıq vəziyyəti (controlled rejim).',
        },
        onOpenChange: {
            action: 'openChanged',
            description: 'Açılıb-bağlanma zamanı çağırılan callback.',
        },
        className: {
            control: 'text',
            description: 'Əlavə stil vermək üçün custom class adı.',
        },
    },
    args: {
        title: 'Accordion başlığı',
        children: 'Bu hissədə accordion-un daxilində göstərilən məzmun yerləşir.',
        defaultOpen: false,
    },
};

export default meta;
type Story = StoryObj<typeof S_Accordion>;

export const Default: Story = {
    name: 'Default (Uncontrolled)',
};

export const OpenByDefault: Story = {
    name: 'İlkin Açıq (defaultOpen)',
    args: {
        defaultOpen: true,
        title: 'İlkin açıq accordion',
    },
};

export const WithLongContent: Story = {
    name: 'Uzun Məzmun',
    args: {
        title: 'Uzun məzmunlu accordion',
        children: `
Bu accordion daha uzun məzmunun necə davrandığını göstərmək üçün nəzərdə tutulub.
Burada istənilən uzunluqda mətn, komponent və ya layout yerləşdirilə bilər.
        `,
    },
};

export const Controlled: Story = {
    name: 'Controlled Accordion',
    render: (args) => {
        const [open, setOpen] = useState(true);

        return <S_Accordion {...args} open={open} onOpenChange={setOpen} />;
    },
    args: {
        title: 'Tam kontrollu accordion',
        children: 'Bu accordion-un open vəziyyəti tam olaraq parent tərəfindən idarə olunur.',
    },
};
