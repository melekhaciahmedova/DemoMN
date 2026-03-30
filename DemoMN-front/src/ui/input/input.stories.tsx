import { useState } from 'react';

import type { Meta, StoryObj } from '@storybook/react';

import S_Input from '.';
import { EyeDisableIcon, EyeIcon, SearchIcon } from '../../shared/icons/index';
import { I_InputProps } from './input-types';

const meta: Meta<typeof S_Input> = {
    title: 'UI/Input',
    tags: ['autodocs'],
    component: S_Input,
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
        onChange: {
            action: 'onChange',
            description: 'Input dəyəri dəyişdikdə çağırılan callback funksiyası.',
            table: { type: { summary: '(value: string) => void' } },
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
    },
};

export default meta;
type Story = StoryObj<typeof S_Input>;

export const Default: Story = {
    args: {
        label: 'Email',
        placeholder: 'example@mail.com',
    },
    parameters: {
        docs: {
            description: {
                story: 'Əsas input nümunəsidir. Default state-də göstərilir və label yuxarıda yerləşir. Formlarda ən çox istifadə olunan standart input tipidir.',
            },
        },
    },
};
/* ----------------------------- WITHOUT LABEL ----------------------------- */
export const WithoutLabel: Story = {
    args: {
        placeholder: 'Dəyər daxil edin',
        label: undefined,
    },
    parameters: {
        docs: {
            description: {
                story: 'Etiketsiz input nümunəsidir. Bu tip inputlar daha kompakt dizaynlarda istifadə olunur və yalnız placeholder ilə yönləndirmə təmin edir.',
            },
        },
    },
};

/* ----------------------------- BASIC ----------------------------- */

/* ----------------------------- WITH DESCRIPTION ----------------------------- */
export const WithDescription: Story = {
    args: {
        label: 'Email',
        description: 'Emailinizi bizlə paylaşmayacağıq.',
        placeholder: 'example@mail.com',
    },
    parameters: {
        docs: {
            description: {
                story: 'Bu nümunədə inputun altında izah mətni göstərilir. İstifadəçiyə əlavə məlumat vermək üçün ideal variantdır (məsələn, təhlükəsizlik və ya məlumatın necə istifadə olunacağı).',
            },
        },
    },
};

export const WithoutLabelWithDescription: Story = {
    args: {
        placeholder: 'Email daxil edin',
        label: undefined,
        description: 'Bu sahə etiketsizdir, amma izah mətni var.',
    },
    parameters: {
        docs: {
            description: {
                story: 'Etiketsiz input, lakin altında izah mətni olan nümunədir. Daha sadə dizayn istəyən, amma istifadəçiyə əlavə məlumat vermək lazım olan hallarda istifadə olunur.',
            },
        },
    },
};

/* ----------------------------- ERROR STATE ----------------------------- */
export const ErrorState: Story = {
    args: {
        label: 'Şifrə',
        placeholder: '••••••••',
        state: 'error',
        errorText: 'Şifrə tələb olunur',
    },
    parameters: {
        docs: {
            description: {
                story: 'Xəta vəziyyəti üçün nümunədir. Input düzgün doldurulmadıqda və ya boş qaldıqda xəta mesajı göstərilir və border rəngi dəyişir. Bu, istifadəçiyə düzgün yönləndirmə verir.',
            },
        },
    },
};

/* ----------------------------- SUCCESS STATE ----------------------------- */
export const SuccessState: Story = {
    args: {
        label: 'İstifadəçi adı',
        state: 'success',
        successText: 'Yaxşı görünür!',
    },
    parameters: {
        docs: {
            description: {
                story: 'Uğurlu vəziyyət üçün nümunədir. Input düzgün doldurulduqda və ya validasiya keçdikdə bu state istifadə olunur və istifadəçiyə pozitiv feedback verir.',
            },
        },
    },
};

/* ----------------------------- LEFT LABEL ----------------------------- */
export const LeftLabel: Story = {
    args: {
        label: 'Telefon',
        labelPosition: 'left',
        labelWidth: 30,
        placeholder: '+994 xx xxx xx xx',
    },
    parameters: {
        docs: {
            description: {
                story: 'Etiketin solda yerləşdiyi layout nümunəsidir. Bu dizayn xüsusilə geniş form sahələrində və ya responsive dizaynlarda daha yaxşı görünür.',
            },
        },
    },
};

/* ----------------------------- ICONS ----------------------------- */
export const WithIcons: Story = {
    args: {
        label: 'Axtarış',
        placeholder: 'Axtar...',
        icons: [
            {
                position: 'right',
                node: <SearchIcon size={16} />,
            },
        ],
    },
    parameters: {
        docs: {
            description: {
                story: 'Inputun sağ tərəfində ikon göstərən nümunədir. Bu tip inputlar axtarış, filtr və ya əlavə funksiya üçün istifadə olunur.',
            },
        },
    },
};

/* ----------------------------- OUTLINE ICONS ----------------------------- */
export const OutlineIcons: Story = {
    args: {
        label: 'Məbləğ',
        placeholder: '0.00',
        icons: [
            {
                position: 'right',
                style: 'outline',
                node: <span>$</span>,
            },
        ],
    },
    parameters: {
        docs: {
            description: {
                story: 'Outline stilində ikonlu input nümunəsidir. Burada ikon inputun kənarında yerləşir və daha yüngül görünüş yaradır.',
            },
        },
    },
};

/* ----------------------------- PASSWORD (INTERACTIVE) ----------------------------- */
export const PasswordToggle: Story = {
    render: (args: I_InputProps) => {
        const [show, setShow] = useState(false);

        return (
            <S_Input
                {...args}
                type={show ? 'text' : 'password'}
                label="Şifrə"
                placeholder="••••••••"
                icons={[
                    {
                        position: 'right',
                        node: show ? <EyeDisableIcon size={16} /> : <EyeIcon size={16} />,
                        onClick: () => setShow(!show),
                    },
                ]}
            />
        );
    },
    parameters: {
        docs: {
            description: {
                story: 'Şifrə inputu üçün göstər/gizlət funksiyası. İstifadəçi ikon vasitəsilə şifrəni görünən və ya gizli edə bilər. Bu, təhlükəsizlik və istifadə rahatlığı üçün faydalıdır.',
            },
        },
    },
};

/* ----------------------------- CUSTOM STYLES ----------------------------- */
export const CustomStyles: Story = {
    args: {
        label: 'Stil edilmiş input',
        placeholder: 'Xüsusi stil',
        labelStyle: {
            fontSize: '14px',
            fontWeight: 600,
            color: '#0d65ba',
        },
        inputTextStyle: {
            fontSize: '15px',
            color: '#1f2937',
        },
    },
    parameters: {
        docs: {
            description: {
                story: 'Label və input mətninə xüsusi stil tətbiq edilmiş nümunədir. Bu story ilə dizaynda rəng, font ölçüsü və ağırlıq kimi parametrləri yoxlamaq olar.',
            },
        },
    },
};
