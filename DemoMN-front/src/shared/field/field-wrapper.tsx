import { forwardRef, useEffect, useRef, useState } from 'react';

import { Field } from '@ark-ui/react/field';

import { cls } from '@/shared/utils';

import { S_Tooltip } from '@/ui';
import styles from '@/ui/input/input.module.css';

import { BaseFieldProps } from './field.types';

const S_FieldWrapper = forwardRef<HTMLDivElement, BaseFieldProps>(
    (
        {
            label,
            labelProps,
            labelStyle,
            col,
            row,
            labelColSpan = 3,
            inputColSpan = 9,
            rowSpan = 1,
            description,
            descriptionProps,
            descriptionStyle,

            details,
            detailsProps,
            detailsStyle,

            placeholderStyle,
            inputTextStyle,
            colSpan,

            state = 'default',
            required,
            errorText,
            successText,

            labelPosition = 'left',
            labelWidth = '30%',
            labelGap = 24,

            rootProps,
            children,
            hasLabel,
            ...rest
        },
        ref
    ) => {
        const computedState = errorText ? 'error' : successText ? 'success' : state;

        const labelTextRef = useRef<HTMLSpanElement | null>(null);
        const descRef = useRef<HTMLSpanElement | null>(null);
        const errorRef = useRef<HTMLDivElement | null>(null);

        const [isLabelOverflow, setIsLabelOverflow] = useState(false);
        const [isDescOverflow, setIsDescOverflow] = useState(false);
        const [isErrorOverflow, setIsErrorOverflow] = useState(false);

        const resolvedLabelWidth =
            typeof labelWidth === 'number'
                ? `${labelWidth}%`
                : typeof labelWidth === 'string' && labelWidth.includes('%')
                  ? labelWidth
                  : '30%';

        useEffect(() => {
            const el = labelTextRef.current;
            if (!el) return;

            const checkOverflow = () => {
                setIsLabelOverflow(el.scrollWidth > el.clientWidth - 20);
            };

            checkOverflow();

            const ro = new ResizeObserver(checkOverflow);
            ro.observe(el);

            return () => ro.disconnect();
        }, [label, resolvedLabelWidth, labelPosition]);

        useEffect(() => {
            const checkOverflow = () => {
                if (descRef.current) {
                    setIsDescOverflow(
                        descRef.current.scrollWidth > descRef.current.clientWidth ||
                            descRef.current.scrollHeight > descRef.current.clientHeight
                    );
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
        }, [description, errorText, labelPosition]);

        const gridStyle = (col: number, row: number, colSpan: number, rowSpan: number): React.CSSProperties => ({
            gridColumn: `${col} / span ${colSpan}`,
            gridRow: `${row} / span ${rowSpan}`,
        });

        const labelStyleVars = {
            ...(labelStyle?.fontSize && { '--label-fs': labelStyle.fontSize }),
            ...(labelStyle?.fontWeight && { '--label-fw': labelStyle.fontWeight }),
            ...(labelStyle?.color && { '--label-color': labelStyle.color }),
            ...(labelStyle?.backgroundColor && { '--label-bg': labelStyle.backgroundColor }),
        } as React.CSSProperties;

        const descriptionStyleVars = {
            ...(descriptionStyle?.fontSize && { '--desc-fs': descriptionStyle.fontSize }),
            ...(descriptionStyle?.fontWeight && { '--desc-fw': descriptionStyle.fontWeight }),
            ...(descriptionStyle?.color && { '--desc-color': descriptionStyle.color }),
            ...(descriptionStyle?.backgroundColor && { '--desc-bg': descriptionStyle.backgroundColor }),
        } as React.CSSProperties;

        const detailsStyleVars = {
            ...(detailsStyle?.fontSize && { '--details-fs': detailsStyle.fontSize }),
            ...(detailsStyle?.fontWeight && { '--details-fw': detailsStyle.fontWeight }),
            ...(detailsStyle?.color && { '--details-color': detailsStyle.color }),
            ...(detailsStyle?.backgroundColor && { '--details-bg': detailsStyle.backgroundColor }),
        } as React.CSSProperties;

        const placeholderStyleVars = {
            ...(placeholderStyle?.fontSize && { '--placeholder-fs': placeholderStyle.fontSize }),
            ...(placeholderStyle?.fontWeight && { '--placeholder-fw': placeholderStyle.fontWeight }),
            ...(placeholderStyle?.color && { '--placeholder-color': placeholderStyle.color }),
            ...(placeholderStyle?.backgroundColor && { '--placeholder-bg': placeholderStyle.backgroundColor }),
        } as React.CSSProperties & Record<string, string>;

        const inputTextStyleVars: React.CSSProperties & Record<string, string> = {
            ...(inputTextStyle?.fontSize && { '--input-fs': inputTextStyle.fontSize }),
            ...(inputTextStyle?.fontWeight && { '--input-fw': inputTextStyle.fontWeight?.toString() }),
            ...(inputTextStyle?.color && { '--input-color': inputTextStyle.color }),
            ...(inputTextStyle?.backgroundColor && { '--input-bg': inputTextStyle.backgroundColor }),
        };

        const renderTop = () => (
            <>
                {(label || details) && (
                    <div className={styles.inputHeader}>
                        <S_Tooltip
                            content={label}
                            disabled={!isLabelOverflow}
                            openDelay={300}
                            closeDelay={300}
                            position="top"
                        >
                            <Field.Label
                                {...labelProps}
                                style={{
                                    ...labelStyleVars,
                                    ...labelProps?.style,
                                    maxWidth: '100%',
                                }}
                                className={cls(styles.label, styles.topLabel)}
                            >
                                <span
                                    ref={labelTextRef}
                                    className={cls(styles.labelText, 'truncate')}
                                    style={{
                                        display: 'block',
                                        maxWidth: '100%',
                                    }}
                                >
                                    {label}
                                </span>

                                {required && <span className={styles.required}>*</span>}
                            </Field.Label>
                        </S_Tooltip>

                        {details && (
                            <span
                                {...detailsProps}
                                style={{ ...detailsStyleVars, ...detailsProps?.style }}
                                className={styles.details}
                            >
                                {details}
                            </span>
                        )}
                    </div>
                )}

                {children}

                {errorText && (
                    <S_Tooltip content={errorText} disabled={!isErrorOverflow}>
                        <Field.ErrorText ref={errorRef as any} className={styles.errorText}>
                            {errorText}
                        </Field.ErrorText>
                    </S_Tooltip>
                )}

                {!errorText && successText && <span className={styles.successText}>{successText}</span>}

                {!errorText && !successText && description && (
                    <div className={styles.descriptionContainer}>
                        <S_Tooltip content={description} disabled={!isDescOverflow}>
                            <span
                                ref={descRef}
                                {...descriptionProps}
                                style={{ ...descriptionStyleVars, ...descriptionProps?.style }}
                                className={cls(styles.description, styles.descriptionEllipsis, 'truncate')}
                            >
                                {description}
                            </span>
                        </S_Tooltip>
                    </div>
                )}
            </>
        );

        const labelWidthPx = `
calc(
  (100% - ${(labelColSpan + inputColSpan - 1) * labelGap}px)
  / ${labelColSpan + inputColSpan}
  * ${labelColSpan}
  + ${(labelColSpan - 1) * labelGap}px
)
`;

        const renderLeft = () => (
            <div className={styles.leftRow} style={{ gap: hasLabel ? labelGap : 0 }}>
                {hasLabel && (
                    <Field.Label
                        {...labelProps}
                        style={{
                            ...labelStyleVars,
                            ...labelProps?.style,
                            width: labelWidthPx,
                            minWidth: labelWidthPx,
                            maxWidth: labelWidthPx,
                            paddingBottom: description ? '22px' : undefined,
                            flexShrink: 0,
                        }}
                        className={cls(styles.label, styles.leftLabel)}
                    >
                        <S_Tooltip content={label} disabled={!isLabelOverflow}>
                            <span ref={labelTextRef} className={cls(styles.labelText, 'truncate')}>
                                {label}
                            </span>
                        </S_Tooltip>

                        {required && <span className={styles.required}>*</span>}

                        {details && (
                            <span
                                {...detailsProps}
                                style={{ ...detailsStyleVars, ...detailsProps?.style }}
                                className={styles.details}
                            >
                                ({details})
                            </span>
                        )}
                    </Field.Label>
                )}

                <div className={styles.leftInputWrapper}>
                    {children}

                    {errorText && (
                        <S_Tooltip content={errorText} disabled={!isErrorOverflow}>
                            <Field.ErrorText ref={errorRef as any} className={styles.errorText}>
                                {errorText}
                            </Field.ErrorText>
                        </S_Tooltip>
                    )}

                    {!errorText && !successText && description && (
                        <S_Tooltip content={description} disabled={!isDescOverflow}>
                            <span
                                ref={descRef}
                                {...descriptionProps}
                                style={{ ...descriptionStyleVars, ...descriptionProps?.style }}
                                className={cls(
                                    styles.description,
                                    'truncate',
                                    descriptionProps?.className,
                                    styles.descriptionRight
                                )}
                            >
                                {description}
                            </span>
                        </S_Tooltip>
                    )}
                </div>
            </div>
        );

        return (
            <Field.Root
                ref={ref}
                {...rest}
                {...rootProps}
                className={cls(
                    styles.root,
                    labelPosition === 'left' ? styles.left : styles.top,
                    computedState === 'error' && styles.error,
                    computedState === 'success' && styles.success,
                    rootProps?.className
                )}
                invalid={computedState === 'error'}
                aria-invalid={computedState === 'error'}
                style={{
                    ...gridStyle(
                        col || 1,
                        row || 1,
                        labelPosition === 'left' ? (hasLabel ? labelColSpan : 0) + inputColSpan : colSpan || 2,
                        rowSpan
                    ),
                    flexDirection: labelPosition === 'top' ? 'column' : 'row',
                    display: 'flex',
                    gap: hasLabel ? labelGap : 0,
                    ...(rootProps?.style || {}),
                    ...labelStyleVars,
                    ...descriptionStyleVars,
                    ...detailsStyleVars,
                    ...placeholderStyleVars,
                    ...inputTextStyleVars,
                }}
            >
                {labelPosition === 'top' ? renderTop() : renderLeft()}
            </Field.Root>
        );
    }
);

export default S_FieldWrapper;
