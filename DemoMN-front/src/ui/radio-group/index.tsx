import React, { forwardRef } from 'react';

import { Checkbox } from '@ark-ui/react/checkbox';

import { cls } from '@/shared/utils';

import styles from './radio-group.module.css';

export type RadioSize = '14' | '16' | '20';

type LabelStyle = React.CSSProperties;

interface I_RadioProps {
    id?: string | number;
    label?: string;
    className?: string;
    orientation?: 'horizontal' | 'vertical';
    size?: RadioSize;

    parentId?: string;
    row?: number;
    col?: number;
    rowSpan?: number;
    colSpan?: number;
    name?: string;
    value?: any;
    itemValue?: any;
    defaultValue?: string[];
    options: { label: string; value: string | number }[];
    labelStyle?: LabelStyle;
    inputProps?: {
        labelStyle?: LabelStyle;
        [key: string]: any;
    };
    direction: string;
    disabled?: boolean;
    onCheckedChange?: (id: string | number) => void;

    onValueChange?: (values: string) => void;
    onChange?: (val: any) => void;
    multiSelect: boolean;
}
// 🔹 internal group state
type RadioGroupStateMap = {
    [parentId: string]: any;
};
const groupState: RadioGroupStateMap = {};

// 🔹 internal force update state map (array of triggers)
const groupRenderTriggers: { [parentId: string]: (() => void)[] } = {};

const S_Radio = forwardRef<HTMLDivElement, I_RadioProps>((props, ref) => {
    const {
        label,
        className,
        size = '16',
        col,
        row,
        colSpan,
        rowSpan,
        value,
        disabled = false,
        labelStyle,
        inputProps,
        options,
        multiSelect,
        direction,
        onChange,
    } = props;

    const gridStyle: React.CSSProperties = {
        position: 'relative',
        gridColumn: col ? `${col} / span ${colSpan ?? 1}` : 'auto',
        gridRow: row ? `${row} / span ${rowSpan ?? 1}` : 'auto',
    };

    const computedLabelStyle = labelStyle ?? inputProps?.labelStyle;

    // 🔥 check selected
    const isChecked = (optionValue: any) => {
        if (multiSelect) {
            return Array.isArray(value) && value.includes(optionValue);
        }
        return value === optionValue;
    };

    const handleChange = (optionValue: any) => {
        if (multiSelect) {
            const newValue = Array.isArray(value) ? [...value] : [];

            if (newValue.includes(optionValue)) {
                // ❌ burda çıxar
                onChange?.(newValue.filter((v) => v !== optionValue));
            } else {
                // ✅ əlavə et
                onChange?.([...newValue, optionValue]);
            }
        } else {
            onChange?.(optionValue);
        }
    };
    return (
        <div ref={ref as any} style={gridStyle}>
            <div
                data-part="root"
                className={cls(styles.radiogroup, className)}
                data-orientation={direction}
                data-size={size}
            >
                {/* ✅ LABEL */}
                {label && (
                    <div data-part="label" style={computedLabelStyle}>
                        {label}
                    </div>
                )}

                {/* ✅ OPTIONS */}
                <div className={styles.itemsWrapper}>
                    {options?.map((option: any, index: number) => {
                        const optionValue = option.value ?? option;

                        return (
                            <Checkbox.Root
                                key={index}
                                className={styles.radioItem}
                                checked={isChecked(optionValue)}
                                disabled={disabled}
                                onPointerDown={(e) => e.stopPropagation()}
                                onClick={(e) => e.stopPropagation()}
                                onCheckedChange={() => handleChange(optionValue)}
                            >
                                <div data-part="item">
                                    <Checkbox.Control className={styles.control} data-part="item-control" />

                                    <Checkbox.Label
                                        className={styles.label}
                                        data-part="item-text"
                                        style={computedLabelStyle}
                                    >
                                        {option.label ?? option}
                                    </Checkbox.Label>

                                    <Checkbox.HiddenInput />
                                </div>
                            </Checkbox.Root>
                        );
                    })}
                </div>
            </div>
        </div>
    );
});
export default S_Radio;
