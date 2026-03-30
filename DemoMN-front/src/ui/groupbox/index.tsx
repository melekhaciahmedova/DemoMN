import clsx from 'clsx';
import React, { FC, ReactNode, useState } from 'react';

import styles from './groupbox.module.css';

export type GroupBoxVariant = 'default' | 'form';

export interface GroupBoxProps {
    title: string;
    children?: ReactNode;
    defaultOpen?: boolean;
    isOpen?: boolean;
    onToggle?: (open: boolean) => void;
    variant?: GroupBoxVariant;
    helpIcon?: ReactNode;
    className?: string;
    col?: number;
    row?: number;
    colSpan?: number;
    rowSpan?: number;
}

const GroupBox: FC<GroupBoxProps> = ({
    title,
    children,
    defaultOpen = true,
    isOpen,
    onToggle,
    variant = 'default',
    helpIcon,
    className,
    col,
    row,
    colSpan,
    rowSpan,
}) => {
    const [internalOpen, setInternalOpen] = useState(defaultOpen);
    const open = isOpen !== undefined ? isOpen : internalOpen;

    const toggle = () => {
        const next = !open;
        setInternalOpen(next);
        onToggle?.(next);
    };
    return (
        <div
            className={clsx(styles.groupBox, styles[variant], className)}
            style={{
                gridColumn: `${col} / span ${colSpan}`,
                gridRow: `${row} / span ${rowSpan}`,
            }}
        >
            <button className={clsx(styles.header, open && styles.headerOpen)} onClick={toggle}>
                <span className={clsx(styles.arrow, open && styles.open)} />
                <span className={styles.title}>{title}</span>

                {helpIcon && <span className={styles.helpIcon}>{helpIcon}</span>}
            </button>

            {open && <div className={clsx(styles.content, variant === 'form' && styles.formContent)}>{children}</div>}
        </div>
    );
};

export default GroupBox;
