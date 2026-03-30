import { DetailedHTMLProps, HTMLAttributes, ReactNode } from 'react';

import { Field } from '@ark-ui/react/field';

export type InputSize = '24' | '28' | '32' | '36' | '44' | '48' | '52';
export type InputState = 'default' | 'error' | 'success';
export type LabelPosition = 'top' | 'left';
export type InputIconStyle = 'inline' | 'outline';
export type InputIconPosition = 'left' | 'right';

export interface LabelStyleVars {
    fontSize?: string;
    fontWeight?: string | number;
    color?: string;
    backgroundColor?: string;
}
export interface GridPositionProps {
    col?: number;
    row?: number;
    labelColSpan?: number;
    inputColSpan?: number;
    colSpan?: number;
    rowSpan?: number;
}
export interface DescriptionStyleVars {
    fontSize?: string;
    fontWeight?: string | number;
    color?: string;
    backgroundColor?: string;
}

export interface DetailsStyleVars {
    fontSize?: string;
    fontWeight?: string | number;
    color?: string;
    backgroundColor?: string;
}

export interface PlaceholderStyleVars {
    fontSize?: string;
    fontWeight?: string | number;
    color?: string;
    backgroundColor?: string;
}

export interface InputTextStyleVars {
    fontSize?: string;
    fontWeight?: string | number;
    color?: string;
    backgroundColor?: string;
}

export interface InputIcon {
    node: React.ReactNode;
    position?: InputIconPosition;
    style?: InputIconStyle;
    onClick?: () => void;
}

export interface BaseFieldProps extends GridPositionProps {
    children?: ReactNode;
    icons?: InputIcon[];

    label?: string;
    labelProps?: Field.LabelProps;
    labelStyle?: LabelStyleVars;

    details?: string;
    detailsProps?: DetailedHTMLProps<HTMLAttributes<HTMLSpanElement>, HTMLSpanElement>;
    detailsStyle?: DetailsStyleVars;

    description?: string;
    descriptionProps?: Field.HelperTextProps;
    descriptionStyle?: DescriptionStyleVars;

    placeholder?: string;
    placeholderProps?: DetailedHTMLProps<HTMLAttributes<HTMLSpanElement>, HTMLSpanElement>;
    placeholderStyle?: PlaceholderStyleVars;

    inputTextStyle?: InputTextStyleVars;

    labelPosition?: LabelPosition;
    labelWidth?: number;
    labelGap?: number;

    state?: InputState;
    required?: boolean;
    errorText?: string;
    successText?: string;

    rootProps?: Field.RootProps;
    hasLabel: boolean;
}
