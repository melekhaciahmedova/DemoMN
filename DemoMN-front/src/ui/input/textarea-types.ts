import { BaseFieldProps } from '@/shared/field/field.types';

import { I_InputProps } from './input-types';

export interface I_TextareaProps extends Omit<I_InputProps, 'type'> {
    resizable?: boolean;
    minRows?: number;
    maxRows?: number;
}
