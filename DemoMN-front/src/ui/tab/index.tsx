import React from 'react';

import { CloseIcon } from '@/shared/icons';

import styles from './style.module.css';

interface STabProps {
    label?: string;
    icon?: React.ReactNode;
    selected?: boolean;
    closable?: boolean;
    onClick?: () => void;
    onClose?: () => void;
    children?: React.ReactNode;
    className?: string;
}

const S_Tab: React.FC<STabProps> = ({
    label,
    icon,
    selected = false,
    closable = false,
    onClick,
    onClose,
    children,
    className = '',
}) => {
    // const handleDoubleClick = (e: React.MouseEvent) => {
    //     if (closable && onClose) {
    //         e.stopPropagation();
    //         onClose();
    //     }
    // };

    return (
        <div
            className={`${styles.tab} ${selected ? styles.selected : ''} ${className}`}
            onClick={onClick}
            // onDoubleClick={handleDoubleClick}
        >
            {icon && <span className={styles.iconSlot}>{icon}</span>}

            {label && <span className={styles.label}>{label}</span>}
            {children && children}

            {closable && (
                <button
                    className={styles.close}
                    onClick={(e) => {
                        e.stopPropagation();
                        onClose?.();
                    }}
                >
                    <CloseIcon width={8} height={8} color="var(--content-secondary, #333)" />
                </button>
            )}
        </div>
    );
};

export default S_Tab;
