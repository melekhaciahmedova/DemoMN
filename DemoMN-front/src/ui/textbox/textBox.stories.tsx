import type { Meta, StoryObj } from '@storybook/react';

import TextBox from './index';

const meta: Meta<typeof TextBox> = {
    title: 'UI/TextBox',
    component: TextBox,
    tags: ['autodocs'],
    args: {
        label: 'Username',
        placeholder: 'Enter username',
        size: '36',
        state: 'default',
        labelPosition: 'top',
        labelWidth: 30,
        type: 'text',
    },
    argTypes: {
        label: {
            control: 'text',
            description: 'Input-un yuxarı hissəsində göstərilən etiket mətni.',
            table: { type: { summary: 'string' } },
        },
        placeholder: {
            control: 'text',
            description: 'Input boş olduqda istifadəçiyə göstərilən ipucu mətni.',
            table: { type: { summary: 'string' } },
        },
        size: {
            control: 'select',
            options: ['24', '28', '36', '44', '48', '52'],
            description: 'Input-un hündürlüyünü təyin edir.',
            table: { type: { summary: 'string' }, defaultValue: { summary: '36' } },
        },
        state: {
            control: 'select',
            options: ['default', 'error', 'success'],
            description: 'Input-un vizual vəziyyətini müəyyən edir.',
            table: { type: { summary: "'default' | 'error' | 'success'" }, defaultValue: { summary: 'default' } },
        },
        labelPosition: {
            control: 'radio',
            options: ['top', 'left'],
            description: 'Label-ın input qarşısında yerləşmə istiqamətini təyin edir.',
            table: { type: { summary: "'top' | 'left'" }, defaultValue: { summary: 'top' } },
        },
        labelWidth: {
            control: 'number',
            description: 'Label solda olduqda label üçün təyin olunan eni (px).',
            table: { type: { summary: 'number' }, defaultValue: { summary: 30 } },
        },
        labelColSpan: {
            control: 'number',
            description: 'Grid layout-da label-in neçə sütunu əhatə edəcəyini göstərir.',
            table: { type: { summary: 'number' }, defaultValue: { summary: 3 } },
        },
        inputColSpan: {
            control: 'number',
            description: 'Grid layout-da input-un neçə sütunu əhatə edəcəyini göstərir.',
            table: { type: { summary: 'number' }, defaultValue: { summary: 9 } },
        },
        type: {
            control: 'text',
            description: 'Input-un type atributu (`text`, `password`, `email` və s.).',
            table: { type: { summary: 'string' }, defaultValue: { summary: 'text' } },
        },
        description: {
            control: 'text',
            description: 'Input-un altındakı izah mətni (helper text).',
            table: { type: { summary: 'string' } },
        },
        details: {
            control: 'text',
            description: 'Label altında göstərilən əlavə məlumat və ya detallı izah.',
            table: { type: { summary: 'string' } },
        },
        errorText: {
            control: 'text',
            description: 'Input state `error` olduqda göstərilən xəta mesajı.',
            table: { type: { summary: 'string' } },
        },
        successText: {
            control: 'text',
            description: 'Input state `success` olduqda göstərilən uğur mesajı.',
            table: { type: { summary: 'string' } },
        },
        placeholderStyle: {
            control: 'object',
            description:
                'Input və ya Textarea placeholder mətninə xüsusi CSS üslubu tətbiq etmək üçün istifadə olunur.',
            table: { type: { summary: 'React.CSSProperties' } },
        },
        leftIcon: {
            control: 'object',
            description: 'Input-un sol tərəfində göstəriləcək ikon.',
            table: { type: { summary: 'ReactNode' } },
        },
        rightIcon: {
            control: 'object',
            description: 'Input-un sağ tərəfində göstəriləcək ikon.',
            table: { type: { summary: 'ReactNode' } },
        },

        icons: {
            control: 'object',
            description: 'Input-un sağ və ya sol tərəfində göstərilən ikonlar üçün array.',
            table: {
                type: {
                    summary:
                        "Array<{ position: 'left' | 'right'; node: ReactNode; style?: string; onClick?: () => void }>",
                },
            },
        },

        onKeyDown: {
            action: 'onKeyDown',
            description: 'Input-da hər hansı bir klaviatura düyməsi basıldığında çağırılan funksionallıq.',
            table: { type: { summary: '(event: React.KeyboardEvent<HTMLInputElement>) => void' } },
        },
        col: {
            control: 'number',
            description: 'Grid layout-da input-un başlayacağı column nömrəsi.',
            table: { type: { summary: 'number' } },
        },
        row: {
            control: 'number',
            description: 'Grid layout-da input-un başlayacağı row nömrəsi.',
            table: { type: { summary: 'number' } },
        },
        required: {
            control: 'boolean',
            description: 'Input-un doldurulmasının tələb olub-olmadığını göstərir.',
            table: { type: { summary: 'boolean' }, defaultValue: { summary: false } },
        },
        labelStyle: {
            control: 'object',
            description: 'Label üçün xüsusi CSS üslubu.',
            table: { type: { summary: 'React.CSSProperties' } },
        },
        inputTextStyle: {
            control: 'object',
            description: 'Input mətn sahəsi üçün xüsusi CSS üslubu.',
            table: { type: { summary: 'React.CSSProperties' } },
        },
        className: {
            control: false,
            description: 'Əsas konteyner üçün əlavə CSS class (daxili istifadə).',
            table: { type: { summary: 'string' } },
        },
        rootProps: {
            control: false,
            description: 'Kök div üçün əlavə prop-lar.',
            table: { type: { summary: 'React.HTMLAttributes<HTMLDivElement>' } },
        },
        labelProps: {
            control: false,
            description: 'Label elementinə əlavə prop-lar.',
            table: { type: { summary: 'React.LabelHTMLAttributes<HTMLLabelElement>' } },
        },

        detailsProps: {
            control: false,
            description: 'Details elementinə əlavə prop-lar.',
            table: { type: { summary: 'React.HTMLAttributes<HTMLDivElement>' } },
        },
        descriptionProps: {
            control: false,
            description: 'Description elementinə əlavə prop-lar.',
            table: { type: { summary: 'React.HTMLAttributes<HTMLDivElement>' } },
        },
        onHover: {
            action: 'onHover',
            description: 'Input üzərində mouse hover hadisəsi baş verdikdə çağırılır.',
            table: { type: { summary: '(e: React.MouseEvent<HTMLInputElement>) => void' } },
        },
        onHoverLeave: {
            action: 'onHoverLeave',
            description: 'Mouse input sahəsindən çıxdıqda çağırılan funksionallıq.',
            table: { type: { summary: '(e: React.MouseEvent<HTMLInputElement>) => void' } },
        },
        onFocusInput: {
            action: 'onFocusInput',
            description: 'Input fokuslandıqda çağırılan callback funksiyası.',
            table: { type: { summary: '(e: React.FocusEvent<HTMLInputElement>) => void' } },
        },
        onBlurInput: {
            action: 'onBlurInput',
            description: 'Input focus-dan çıxdıqda çağırılan callback funksiyası.',
            table: { type: { summary: '(e: React.FocusEvent<HTMLInputElement>) => void' } },
        },
        onChangeInput: {
            action: 'onChangeInput',
            description: 'Input-un dəyişiklik hadisəsi (native event).',
            table: { type: { summary: '(e: React.ChangeEvent<HTMLInputElement>) => void' } },
        },
        onChange: {
            action: 'onChange',
            description: 'Input dəyəri dəyişdikdə çağırılan callback funksiyası.',
            table: { type: { summary: '(value: string) => void' } },
        },
    },
};

export default meta;
type Story = StoryObj<typeof TextBox>;

export const Default: Story = {
    args: {
        label: 'Ad',
        placeholder: 'Adınızı daxil edin',
    },
};
