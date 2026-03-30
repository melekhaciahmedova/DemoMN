import { DetailedHTMLProps, HTMLAttributes } from 'react';

import { Field } from '@ark-ui/react';

import { BaseFieldProps, InputIcon } from '@/shared/field/field.types';

export type InputSize = '24' | '28' | '32' | '36' | '44' | '48' | '52';
export type InputState = 'default' | 'error' | 'success';

export interface I_InputProps extends BaseFieldProps, Omit<Field.InputProps, 'size'> {
    size?: InputSize;
    label?: string;
    placeholder?: string;
    placeholderProps?: DetailedHTMLProps<HTMLAttributes<HTMLSpanElement>, HTMLSpanElement>;
    icon?: InputIcon;
    leftIcon?: InputIcon;
    rightIcon?: InputIcon;
    inputProps?: {
        icons?: InputIcon[];
        description?: string;
        details?: string;
        labelStyle?: any;
        placeholderStyle?: any;
        inputTextStyle?: any;
        descriptionStyle?: any;
        detailsStyle?: any;
    };
    labelPosition?: 'top' | 'left';
    state?: InputState;
    onHover?: (e: React.MouseEvent<HTMLInputElement>) => void;
    onHoverLeave?: (e: React.MouseEvent<HTMLInputElement>) => void;
    onFocusInput?: (e: React.FocusEvent<HTMLInputElement>) => void;
    onBlurInput?: (e: React.FocusEvent<HTMLInputElement>) => void;
    onChangeInput?: (e: React.ChangeEvent<HTMLInputElement>) => void;
    onKeyDown?: (e: React.KeyboardEvent<HTMLInputElement>) => void;
}
