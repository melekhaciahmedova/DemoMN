import React from 'react';

import { Meta, StoryObj } from '@storybook/react';

import S_Input from '../input';
import GroupBox, { GroupBoxProps } from './index';

const meta: Meta<GroupBoxProps> = {
    title: 'UI/GroupBox',
    tags: ['autodocs'],
    component: GroupBox,
    argTypes: {
        title: {
            description: 'Qrup başlığı. Komponentin yuxarısında görünəcək mətn.',
            control: { type: 'text' },
        },
        children: {
            description: 'Qrupun içində göstəriləcək məzmun.',
            control: { type: 'text' },
        },
        defaultOpen: {
            description: 'Qrupun ilk renderdə açıq olub olmamasını təyin edir.',
            control: { type: 'boolean' },
        },
        isOpen: {
            description: 'Qrupun açıq/qapalı olmasını xarici olaraq idarə etmək üçün istifadə olunur.',
            control: { type: 'boolean' },
        },
        onToggle: {
            description:
                'Qrup açılıb/qapandıqda çağırılan callback funksiyası. Açıq vəziyyət `true`, bağlı vəziyyət `false` qaytarır.',
            action: 'toggled',
        },
        variant: {
            description: '`default` və ya `form` variantını seçmək üçün istifadə olunur.',
            control: {
                type: 'radio',
                options: ['default', 'form'],
            },
        },
        helpIcon: {
            description: 'Başlıq yanında göstəriləcək əlavə ikon (mövcud deyil, boş buraxıla bilər).',
            control: false,
        },
        className: {
            description: 'Komponentə əlavə CSS sinifləri vermək üçün istifadə olunur.',
            control: { type: 'text' },
        },
    },
    args: {
        title: 'Başlıq',
        isOpen: true,
        defaultOpen: true,
    },
};

export default meta;

type Story = StoryObj<GroupBoxProps>;

export const Default: Story = {
    args: {
        title: 'Qrup Başlığı',
        children: <p>Burada qrupun məzmunu olacaq.</p>,
        defaultOpen: true,
        variant: 'default',
        helpIcon: undefined,
    },
};

export const FormVariant: Story = {
    args: {
        title: 'Form Variantı',
        children: (
            <>
                <S_Input labelPosition="left" label="Name" col={1} row={1} size="36" />
                <S_Input labelPosition="left" label="Email" col={1} row={2} size="36" />
            </>
        ),
        defaultOpen: true,
        variant: 'form',
        helpIcon: undefined,
    },
};
