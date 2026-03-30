import { forwardRef, useEffect, useRef, useState } from 'react';

import { Field } from '@ark-ui/react/field';

import { cls } from '@/shared/utils';

import S_Tooltip from '../tooltip';
import styles from './input-textarea.module.css';
import { I_InputProps } from './input-types';

export interface I_TextareaProps extends Omit<I_InputProps, 'type' | 'labelPosition'> {
    resizable?: boolean;
    minRows?: number;

    col?: number;
    row?: number;
    colSpan?: number;
    rowSpan?: number;
    labelColSpan?: number;
    inputColSpan?: number;
    labelGap?: number;
    descriptionStyle?: {
        fontSize?: string;
        fontWeight?: number | string;
        color?: string;
        backgroundColor?: string;
    };

    detailsStyle?: {
        fontSize?: string;
        fontWeight?: number | string;
        color?: string;
        backgroundColor?: string;
    };

    placeholderStyle?: {
        fontSize?: string;
        fontWeight?: number | string;
        color?: string;
        backgroundColor?: string;
    };

    inputTextStyle?: {
        fontSize?: string;
        fontWeight?: number | string;
        color?: string;
        backgroundColor?: string;
    };

    description?: string;
    details?: string;

    descriptionProps?: React.HTMLAttributes<HTMLSpanElement>;
    detailsProps?: React.HTMLAttributes<HTMLSpanElement>;

    label?: string;
    labelPosition?: 'left' | 'right';
}

const S_Textarea = forwardRef<HTMLTextAreaElement, I_TextareaProps>((props, ref) => {
    const {
        resizable = true,
        minRows = 2,
        className,
        col = 1,
        row = 4,
        rowSpan,
        labelColSpan = 1,
        inputColSpan = 1,
        labelGap = 24,
        label,
        labelPosition = 'left',
        style,
        colSpan,
        defaultValue,
        readOnly,
        tabIndex,
        placeholder,
        onChange,
        onCopy,
        onCut,
        value,
        onPaste,
    } = props;

    const GRID_CONFIG = {
        columns: 12,
        baseRowHeight: 32,
        colGap: 24,
        rowGap: 12,
    };

    const textareaRef = useRef<HTMLTextAreaElement>(null);

    const descRef = useRef<HTMLSpanElement | null>(null);
    const errorRef = useRef<HTMLDivElement | null>(null);

    const [isDescOverflow, setIsDescOverflow] = useState(false);
    const [isErrorOverflow, setIsErrorOverflow] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        onChange?.(e as any);
    };

    useEffect(() => {
        if (!ref) return;
        if (typeof ref === 'function') ref(textareaRef.current);
        else (ref as any).current = textareaRef.current;
    }, [ref]);

    useEffect(() => {
        const checkOverflow = () => {
            if (descRef.current) {
                setIsDescOverflow(descRef.current.scrollWidth > descRef.current.clientWidth);
            } else {
                setIsDescOverflow(false);
            }

            if (errorRef.current) {
                setIsErrorOverflow(
                    errorRef.current.scrollWidth > errorRef.current.clientWidth ||
                        errorRef.current.scrollHeight > errorRef.current.clientHeight
                );
            } else {
                setIsErrorOverflow(false);
            }
        };

        checkOverflow();
        window.addEventListener('resize', checkOverflow);

        return () => window.removeEventListener('resize', checkOverflow);
    }, [props.description, props.errorText]);

    const safeMinRows = Math.max(minRows, 1);
    const safeRowSpan = Math.max(rowSpan ?? safeMinRows, safeMinRows);

    const rowHeight = 32;
    const rowGap = GRID_CONFIG.rowGap;

    const minHeight = safeMinRows * rowHeight;
    const maxHeight =
        labelPosition === 'left'
            ? safeRowSpan * rowHeight + (safeRowSpan - 1) * rowGap
            : safeRowSpan * rowHeight + (safeRowSpan - 1) * rowGap - 12 - GRID_CONFIG.baseRowHeight;

    const labelStyleVars = {
        ...(props.labelStyle?.fontSize && { '--label-fs': props.labelStyle.fontSize }),
        ...(props.labelStyle?.fontWeight && { '--label-fw': props.labelStyle.fontWeight }),
        ...(props.labelStyle?.color && { '--label-color': props.labelStyle.color }),
        ...(props.labelStyle?.backgroundColor && { '--label-bg': props.labelStyle.backgroundColor }),
    } as React.CSSProperties;

    const descriptionStyleVars = {
        ...(props.descriptionStyle?.fontSize && { '--desc-fs': props.descriptionStyle.fontSize }),
        ...(props.descriptionStyle?.fontWeight && { '--desc-fw': props.descriptionStyle.fontWeight }),
        ...(props.descriptionStyle?.color && { '--desc-color': props.descriptionStyle.color }),
        ...(props.descriptionStyle?.backgroundColor && { '--desc-bg': props.descriptionStyle.backgroundColor }),
    } as React.CSSProperties;

    const detailsStyleVars = {
        ...(props.detailsStyle?.fontSize && { '--details-fs': props.detailsStyle.fontSize }),
        ...(props.detailsStyle?.fontWeight && { '--details-fw': props.detailsStyle.fontWeight }),
        ...(props.detailsStyle?.color && { '--details-color': props.detailsStyle.color }),
        ...(props.detailsStyle?.backgroundColor && { '--details-bg': props.detailsStyle.backgroundColor }),
    } as React.CSSProperties;

    const placeholderStyleVars = {
        ...(props.placeholderStyle?.fontSize && { '--placeholder-fs': props.placeholderStyle.fontSize }),
        ...(props.placeholderStyle?.fontWeight && { '--placeholder-fw': props.placeholderStyle.fontWeight }),
        ...(props.placeholderStyle?.color && { '--placeholder-color': props.placeholderStyle.color }),
        ...(props.placeholderStyle?.backgroundColor && { '--placeholder-bg': props.placeholderStyle.backgroundColor }),
    } as React.CSSProperties & Record<string, string>;

    const inputTextStyleVars = {
        ...(props.inputTextStyle?.fontSize && { '--input-fs': props.inputTextStyle.fontSize }),
        ...(props.inputTextStyle?.fontWeight && { '--input-fw': props.inputTextStyle.fontWeight?.toString() }),
        ...(props.inputTextStyle?.color && { '--input-color': props.inputTextStyle.color }),
        ...(props.inputTextStyle?.backgroundColor && { '--input-bg': props.inputTextStyle.backgroundColor }),
    } as React.CSSProperties & Record<string, string>;

    const gridStyle: React.CSSProperties = {
        gridColumn: `${col} / span ${labelPosition === 'left' ? labelColSpan + inputColSpan : colSpan || 2}`,
        gridRow: `${row} / span ${rowSpan}`,
        gap: labelPosition === 'left' ? labelGap : 12,
        position: 'relative',
        height: '100%',
        ...style,
    };

    const labelWidthPx = `
calc(
  (100% - ${(labelColSpan + inputColSpan - 1) * labelGap}px)
  / ${labelColSpan + inputColSpan}
  * ${labelColSpan}
  + ${(labelColSpan - 1) * labelGap}px
)
`;

    const textareaStyle: React.CSSProperties = {
        minHeight,
        maxHeight,
        resize: resizable ? 'vertical' : 'none',
    };

    return (
        <div
            className={cls(styles.textareaWrapper, className)}
            style={{
                ...gridStyle,
                ...labelStyleVars,
                ...descriptionStyleVars,
                ...detailsStyleVars,
                ...placeholderStyleVars,
                ...inputTextStyleVars,
            }}
        >
            <div
                style={{
                    display: 'flex',
                    width: '100%',
                    height: '100%',
                    justifyContent: 'space-between',
                    flexDirection: labelPosition === 'left' ? 'row' : 'column',
                    gap: labelPosition === 'left' ? labelGap : 12,
                }}
            >
                {label && (
                    <label
                        className="truncate"
                        style={{
                            ...labelStyleVars,
                            width: labelPosition === 'left' ? labelWidthPx : '100%',
                            minWidth: labelPosition === 'left' ? labelWidthPx : '100%',
                            position: 'relative',
                            display: 'flex',
                            height: labelPosition === 'left' ? '100%' : GRID_CONFIG.baseRowHeight,
                        }}
                    >
                        <S_Tooltip content={label}>
                            <span
                                className={styles.labelText}
                                style={{
                                    height: labelPosition === 'left' ? '100%' : GRID_CONFIG.baseRowHeight,
                                    alignItems: labelPosition === 'left' ? 'auto' : 'center',
                                }}
                            >
                                {label}
                            </span>
                        </S_Tooltip>

                        {props.details && (
                            <span
                                {...props.detailsProps}
                                style={{ ...detailsStyleVars, ...props.detailsProps?.style }}
                                className={styles.details}
                            >
                                {props.details}
                            </span>
                        )}
                    </label>
                )}

                <div
                    style={{
                        width: '100%',
                        position: 'relative',
                        display: 'flex',
                        height: '100%',
                        flexDirection: 'column',
                    }}
                >
                    <Field.Textarea
                        ref={textareaRef}
                        rows={safeMinRows}
                        tabIndex={tabIndex}
                        placeholder={placeholder}
                        defaultValue={defaultValue}
                        onChange={handleChange}
                        value={value}
                        style={textareaStyle}
                        className={styles.textarea}
                        onCopy={onCopy as any}
                        readOnly={readOnly}
                        onCut={onCut as any}
                        onPaste={onPaste as any}
                    />

                    {!props.errorText && !props.successText && props.description && (
                        <div className={styles.descriptionContainer}>
                            <S_Tooltip content={props.description} disabled={!isDescOverflow}>
                                <span
                                    ref={descRef}
                                    {...props.descriptionProps}
                                    style={{
                                        ...descriptionStyleVars,
                                        ...props.descriptionProps?.style,
                                    }}
                                    className={cls(styles.description, 'truncate')}
                                >
                                    {props.description}
                                </span>
                            </S_Tooltip>
                        </div>
                    )}

                    {props.errorText && (
                        <S_Tooltip content={props.errorText} disabled={!isErrorOverflow}>
                            <div ref={errorRef} className={styles.errorText}>
                                {props.errorText}
                            </div>
                        </S_Tooltip>
                    )}
                </div>
            </div>
        </div>
    );
});

S_Textarea.displayName = 'S_Textarea';
export default S_Textarea;
