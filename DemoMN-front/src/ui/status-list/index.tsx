import clsx from 'clsx';
import React, { FC, useEffect, useMemo, useRef, useState } from 'react';

import { ErrorInfo, Info, PrimaryInfo, SuccessInfo, WarningInfo } from '@/shared/icons';

import S_Button from '../button';
import S_Checkbox from '../checkbox';
import S_Tooltip from '../tooltip';
import styles from './statusList.module.css';

export type StatusVariant = 'default' | 'info' | 'success' | 'warning' | 'error';

type StatusListType = 'single' | 'multiline';

interface StatusListItemProps {
    checked?: boolean;
    onCheckedChange: (checked: boolean) => void;

    label: string;
    description?: string;

    infoType?: StatusListType;
    variant?: StatusVariant;
    col?: number;
    row?: number;
    labelGap?: number;
    colSpan?: number;
    rowSpan?: number;
    action?: {
        label: string;
        onClick: () => void;
        disabled?: boolean;
    };

    disabled?: boolean;
    className?: string;
    hasCheckbox?: boolean;
    inputProps?: any;
}

const StatusList = React.forwardRef<HTMLDivElement, StatusListItemProps>(
    (
        {
            checked,
            onCheckedChange,
            label,
            description,
            infoType = 'single',
            variant = 'default',
            col = 1,
            row = 1,
            labelGap = 10,
            colSpan = 12,
            rowSpan = 1,
            hasCheckbox = false,
            action,
            disabled = false,
            className,

            inputProps,
            ...rest
        },
        ref
    ) => {
        const { labelStyle, descriptionStyle } = inputProps || {};

        const labelStyleVars = {
            ...(rowSpan && { '--row-span': rowSpan * 2 }),
            ...(labelStyle?.fontSize && { '--label-fs': labelStyle.fontSize }),
            ...(labelStyle?.fontWeight && { '--label-fw': labelStyle.fontWeight }),
            ...(labelStyle?.color && { '--label-color': labelStyle.color }),
            ...(labelStyle?.backgroundColor && { '--label-bg': labelStyle.backgroundColor }),
        } as React.CSSProperties;

        const descriptionStyleVars = {
            ...(rowSpan && { '--row-span': rowSpan * 2 }),
            ...(descriptionStyle?.fontSize && { '--desc-fs': descriptionStyle.fontSize }),
            ...(descriptionStyle?.fontWeight && { '--desc-fw': descriptionStyle.fontWeight }),
            ...(descriptionStyle?.color && { '--desc-color': descriptionStyle.color }),
            ...(descriptionStyle?.backgroundColor && { '--desc-bg': descriptionStyle.backgroundColor }),
        } as React.CSSProperties;

        const icon = useMemo(() => {
            switch (variant) {
                case 'default':
                    return <Info />;
                case 'info':
                    return <PrimaryInfo />;
                case 'success':
                    return <SuccessInfo />;
                case 'warning':
                    return <WarningInfo />;
                case 'error':
                    return <ErrorInfo />;
                default:
                    return <PrimaryInfo />;
            }
        }, [variant]);

        const buttonColor = variant === 'error' ? 'red' : undefined;

        const gridStyle: React.CSSProperties = {
            gridColumn: `${col} / span ${colSpan}`,
            gridRow: `${row} / span ${rowSpan}`,
            position: 'relative',
        };

        /** overflow check */
        const descRef = useRef<HTMLParagraphElement>(null);
        const [isOverflow, setIsOverflow] = useState(false);

        useEffect(() => {
            if (!descRef.current) return;
            const el = descRef.current;
            setIsOverflow(el.scrollHeight > el.clientHeight);
        }, [description]);

        const labelRef = useRef<HTMLSpanElement>(null);
        const [isLabelOverflow, setIsLabelOverflow] = useState(false);

        useEffect(() => {
            const el = labelRef.current;
            if (!el) return;

            const check = () => {
                setIsLabelOverflow(el.scrollWidth > el.clientWidth);
            };

            check();

            const ro = new ResizeObserver(check);
            ro.observe(el);

            return () => ro.disconnect();
        }, [label]);

        return (
            <div
                ref={ref}
                {...rest}
                style={{ ...gridStyle, ...labelStyleVars }}
                className={clsx(styles.root, styles[variant], styles[infoType], disabled && styles.disabled, className)}
            >
                <div className={styles.left} style={{ gap: labelGap }}>
                    <div className={styles.icon}>{icon}</div>

                    <div className={styles.content} style={{ gap: labelGap }}>
                        {hasCheckbox ? (
                            <S_Checkbox
                                checked={checked}
                                disabled={disabled}
                                size="16"
                                label={label}
                                labelGap={labelGap}
                                labelStyle={{
                                    fontSize: '14px',
                                    fontWeight: 600,
                                    color:
                                        variant === 'default'
                                            ? '#333'
                                            : variant === 'info'
                                              ? '#155DFC'
                                              : variant === 'success'
                                                ? '#00C274'
                                                : variant === 'warning'
                                                  ? '#FB0'
                                                  : variant === 'error'
                                                    ? '#FF2056'
                                                    : '#333',
                                    ...labelStyle,
                                }}
                            />
                        ) : (
                            <S_Tooltip content={label} disabled={!isLabelOverflow} position="top">
                                <span
                                    ref={labelRef}
                                    className={styles.labelOnly}
                                    style={{
                                        display: 'block',
                                        width: '100%',
                                        fontSize: '14px',
                                        fontWeight: 600,
                                        color:
                                            variant === 'default'
                                                ? '#333'
                                                : variant === 'info'
                                                  ? '#155DFC'
                                                  : variant === 'success'
                                                    ? '#00C274'
                                                    : variant === 'warning'
                                                      ? '#FB0'
                                                      : variant === 'error'
                                                        ? '#FF2056'
                                                        : '#333',
                                        ...labelStyle,
                                    }}
                                >
                                    {label}
                                </span>
                            </S_Tooltip>
                        )}

                        {infoType === 'multiline' && description && (
                            <S_Tooltip content={description} disabled={!isOverflow} position="top">
                                <p ref={descRef} className={styles.description} style={descriptionStyleVars}>
                                    {description}
                                </p>
                            </S_Tooltip>
                        )}
                    </div>
                </div>

                {action && (
                    <S_Button
                        variant="outlined"
                        size="28"
                        color={buttonColor}
                        disabled={disabled || action.disabled}
                        onClick={action.onClick}
                        className={styles.action}
                    >
                        {action.label}
                    </S_Button>
                )}
            </div>
        );
    }
);
export default StatusList;
