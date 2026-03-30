import React, { useEffect, useRef } from 'react';

import { FolderAddIcon, MonitorIcon } from '@/shared/icons';

import styles from './style.module.css';

interface FileMenuProps {
    open: boolean;
    onClose: () => void;
    onSelectExisting?: () => void;
    onSelectComputer?: () => void;
}

const S_FileMenu: React.FC<FileMenuProps> = ({ open, onClose, onSelectExisting, onSelectComputer }) => {
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (ref.current && !ref.current.contains(e.target as Node)) {
                onClose();
            }
        };
        if (open) document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [open, onClose]);

    return (
        <>
            {open && (
                <>
                    {' '}
                    <div
                        className={styles.menuItem}
                        onClick={(e) => {
                            e.stopPropagation();
                            onSelectExisting?.();
                            onClose();
                        }}
                    >
                        <FolderAddIcon width={18} height={18} />
                        <span>Mövcud fayllardan yüklə</span>
                    </div>
                    <div
                        className={`${styles.menuItem} ${styles.active}`}
                        onClick={(e) => {
                            e.stopPropagation();
                            onSelectComputer?.();
                            onClose();
                        }}
                    >
                        <MonitorIcon width={18} height={18} />
                        <span>Kompüterdən yüklə</span>
                    </div>
                </>
            )}
        </>
    );
};

export default S_FileMenu;
