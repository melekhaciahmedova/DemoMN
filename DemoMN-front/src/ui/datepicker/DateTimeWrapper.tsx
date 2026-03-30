import React, { forwardRef, useEffect, useMemo, useRef, useState } from 'react';

import S_Tooltip from '../tooltip';
import styles from './style.module.css';

type DateTimeWrapperProps = React.HTMLAttributes<HTMLDivElement> & {
    children: React.ReactNode;
    error?: string | false;
    label?: string;
    labelPosition?: 'top' | 'left';
    customSize?: 24 | 28 | 32 | 36 | 44;
    col?: string | number;
    row?: string | number;
    inputColSpan?: number;
    labelColSpan?: number;
    labelGap?: number;
    rowSpan?: number;
    colSpan?: number;
    hasLabel?: boolean;
};

const DateTimeWrapper = forwardRef<HTMLDivElement, DateTimeWrapperProps>(
    (
        {
            children,
            error,
            label,
            labelPosition = 'top',
            style,
            col,
            row,
            inputColSpan = 1,
            hasLabel = true,
            labelColSpan = 1,
            labelGap = 0,
            colSpan = 2,
            rowSpan = 1,
            customSize = 32,
            ...rest
        },
        ref
    ) => {
        const sizeClass = styles[`size${customSize}`];
        const hasError = Boolean(error);
        const labelPosClass = labelPosition === 'left' ? styles.labelLeft : styles.labelTop;

        const gridStyle: React.CSSProperties = {
            gridColumn: `${col} / span ${labelPosition === 'left' ? labelColSpan + inputColSpan : colSpan || 2}`,
            gridRow: `${row} / span ${rowSpan}`,
            gap: labelPosition === 'left' ? labelGap : 12,
            position: 'relative',
            ...style,
        };

        const getLabelWidth = (labelColSpan: number, inputColSpan: number, gap: number) => `calc(
      (100% - ${(labelColSpan + inputColSpan - 1) * gap}px)
      / ${labelColSpan + inputColSpan}
      * ${labelColSpan}
      + ${(labelColSpan - 1) * gap}px
    )`;

        const labelRef = useRef<HTMLLabelElement | null>(null);
        const errorRef = useRef<HTMLSpanElement | null>(null);

        const [isLabelOverflow, setIsLabelOverflow] = useState(false);
        const [isErrorOverflow, setIsErrorOverflow] = useState(false);

        const labelWidth = useMemo(
            () => getLabelWidth(labelColSpan, inputColSpan, labelGap),
            [labelColSpan, inputColSpan, labelGap]
        );

        useEffect(() => {
            const checkLabelOverflow = () => {
                const el = labelRef.current;
                if (!el) return;
                setIsLabelOverflow(el.scrollWidth > el.clientWidth);
            };

            const checkErrorOverflow = () => {
                const el = errorRef.current;
                if (!el) return;
                setIsErrorOverflow(el.scrollWidth > el.clientWidth);
            };

            checkLabelOverflow();
            checkErrorOverflow();

            window.addEventListener('resize', checkLabelOverflow);
            window.addEventListener('resize', checkErrorOverflow);

            return () => {
                window.removeEventListener('resize', checkLabelOverflow);
                window.removeEventListener('resize', checkErrorOverflow);
            };
        }, [label, labelWidth, error]);

        return (
            <div
                className={`${styles.wrapper} ${sizeClass} ${labelPosClass} ${hasError ? styles.hasError : ''}`}
                style={gridStyle}
                ref={ref}
                {...rest}
            >
                {hasLabel && (
                    <label
                        ref={labelRef}
                        style={{
                            width: labelPosition === 'left' ? labelWidth : '100%',
                            minWidth: labelPosition === 'left' ? labelWidth : '100%',
                            position: 'relative',
                            height: '100%',
                        }}
                        className={`${styles.label} truncate`}
                    >
                        <S_Tooltip content={label} disabled={!isLabelOverflow}>
                            <span className={styles.labelText}>{label}</span>
                        </S_Tooltip>
                    </label>
                )}

                <div className={styles.pickerContainer}>
                    {children}

                    {error && (
                        <S_Tooltip content={error} disabled={!isErrorOverflow}>
                            <span
                                ref={errorRef}
                                className={styles.errorDescription}
                                style={{
                                    display: 'block',
                                    whiteSpace: 'nowrap',
                                    overflow: 'hidden',
                                    textOverflow: 'ellipsis',
                                }}
                            >
                                {error}
                            </span>
                        </S_Tooltip>
                    )}
                </div>
            </div>
        );
    }
);

export default DateTimeWrapper;
