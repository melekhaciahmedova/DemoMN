import React, { forwardRef, useEffect, useRef, useState } from 'react';

import { Checkbox, CheckboxLabelProps, CheckboxRootProps } from '@ark-ui/react/checkbox';

import { MinusIcon, TickIconn } from '@/shared/icons';
import { cls } from '@/shared/utils';

import S_Tooltip from '../tooltip';
import styles from './checkbox.module.css';

type CheckboxSize = '14' | '16' | '20';
type LabelPosition = 'left' | 'right';

export interface LabelStyleVars {
    fontSize?: string;
    fontWeight?: string | number;
    color?: string;
    backgroundColor?: string;
}

interface I_CheckboxProps extends CheckboxRootProps {
    label?: string;
    labelProps?: CheckboxLabelProps;
    labelStyle?: LabelStyleVars;
    size?: CheckboxSize;
    checked?: boolean;
    indeterminate?: boolean;
    labelPosition?: LabelPosition;

    col?: number;
    row?: number;
    colSpan?: number;
    rowSpan?: number;
    errorText?: string;
    labelGap?: number;
}

const S_Checkbox = forwardRef<HTMLLabelElement, I_CheckboxProps>((props, ref) => {
    const {
        label,
        labelProps,
        labelStyle,
        size = '14',
        disabled,
        checked,
        className,
        indeterminate = false,
        labelPosition = 'right',
        onCheckedChange,
        errorText,

        col = 1,
        row = 1,
        rowSpan = 1,
        labelGap = 2,
        colSpan = 1,
        style,
        ...rootProps
    } = props;

    const gridStyle: React.CSSProperties = {
        gridColumn: `${col} / span ${colSpan}`,
        gridRow: `${row} / span ${rowSpan}`,
        gap: labelGap,
    };

    const [isOverflow, setIsOverflow] = useState(false);

    const labelStyleVars = {
        ...(labelStyle?.fontSize && { '--label-fs': labelStyle.fontSize }),
        ...(labelStyle?.fontWeight && { '--label-fw': labelStyle.fontWeight }),
        ...(labelStyle?.color && { '--label-color': labelStyle.color }),
        ...(labelStyle?.backgroundColor && {
            '--label-bg': labelStyle.backgroundColor,
        }),
    } as React.CSSProperties;

    const labelTextRef = useRef<HTMLSpanElement>(null);

    useEffect(() => {
        const el = labelTextRef.current;
        if (!el) return;

        const check = () => setIsOverflow(el.scrollWidth > el.clientWidth);
        check();

        const ro = new ResizeObserver(check);
        ro.observe(el);
        return () => ro.disconnect();
    }, [label, colSpan]);

    const LabelNode = (
        <Checkbox.Label
            {...labelProps}
            style={{
                ...labelStyleVars,
                ...(labelProps?.style || {}),
                display: 'block',
                width: '100%',
            }}
        >
            <S_Tooltip content={label} disabled={!isOverflow} position="top">
                <span ref={labelTextRef} className={styles.label} style={{ display: 'block', width: '100%' }}>
                    {label}
                </span>
            </S_Tooltip>
        </Checkbox.Label>
    );

    return (
        <Checkbox.Root
            {...rootProps}
            className={cls(styles.checkbox, className)}
            data-size={size}
            data-indeterminate={indeterminate}
            disabled={disabled}
            checked={checked}
            onCheckedChange={onCheckedChange}
            style={{ ...labelStyleVars, ...gridStyle, ...style }}
        >
            {label && labelPosition === 'left' && LabelNode}

            <div>
                <Checkbox.Control>
                    <Checkbox.Indicator>{indeterminate ? <MinusIcon /> : <TickIconn />}</Checkbox.Indicator>
                </Checkbox.Control>
            </div>

            {label && labelPosition === 'right' && LabelNode}

            <Checkbox.HiddenInput className={styles.hiddenInputFixed} />
            {errorText && <p className={styles.errorText}>{errorText}</p>}
        </Checkbox.Root>
    );
});

export default S_Checkbox;
