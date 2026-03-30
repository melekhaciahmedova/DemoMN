import React, { useEffect, useMemo, useRef, useState } from 'react';

import { CloseIcon, SearchIcon } from '@/shared/icons';

import { S_Button, S_Input } from '@/ui';

import styles from './style.module.css';

interface TabItem {
    id: string;
    label: string;
    path: string;
}

interface Props {
    tabs: TabItem[];
    activeTabId: string | null;
    isOpen: boolean;
    onClose: () => void;
    onTabClick: (tab: TabItem) => void;
    onCloseTab: (id: string) => void;
    onCloseAllTabs: () => void;
}

const MoreTabsModal: React.FC<Props> = ({
    tabs,
    activeTabId,
    isOpen,
    onClose,
    onTabClick,
    onCloseTab,
    onCloseAllTabs,
}) => {
    const searchInputRef = useRef<HTMLInputElement | null>(null);
    const wrapperRef = useRef<HTMLDivElement | null>(null);

    const [search, setSearch] = useState('');

    const filteredTabs = useMemo(() => {
        const query = search.trim().toLowerCase();
        if (!query) return tabs;

        return tabs.filter((tab) => tab.label.toLowerCase().includes(query));
    }, [tabs, search]);

    useEffect(() => {
        if (isOpen) {
            const timer = setTimeout(() => {
                searchInputRef.current?.focus();
            }, 0);

            return () => clearTimeout(timer);
        }

        setSearch('');
    }, [isOpen]);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            const target = event.target as Node;

            if (wrapperRef.current && !wrapperRef.current.contains(target)) {
                onClose();
            }
        };

        if (isOpen) {
            document.addEventListener('mousedown', handleClickOutside);
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    return (
        <div className={styles.moreDropdown} ref={wrapperRef}>
            <div className={styles.moreModalContent}>
                <div className={styles.searchBox}>
                    <S_Input
                        hasLabel
                        ref={searchInputRef}
                        size="36"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        onKeyDown={(e) => e.stopPropagation()}
                        placeholder="Axtar"
                        rightIcon={{
                            node: <SearchIcon width={16} height={16} />,
                            style: 'inline',
                            position: 'right',
                        }}
                    />
                </div>

                <div className={styles.moreList}>
                    {filteredTabs.length ? (
                        filteredTabs.map((tab) => {
                            const isSelected = activeTabId === tab.id;

                            return (
                                <div
                                    key={tab.id}
                                    className={`${styles.moreListItem} ${isSelected ? styles.moreListItemActive : ''}`}
                                    onClick={() => onTabClick(tab)}
                                >
                                    <button type="button" className={styles.moreListLabel}>
                                        {tab.label}
                                    </button>

                                    <button
                                        type="button"
                                        className={styles.moreListClose}
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            onCloseTab(tab.id);
                                        }}
                                    >
                                        <CloseIcon />
                                    </button>
                                </div>
                            );
                        })
                    ) : (
                        <div className={styles.emptyState}>Tab tapılmadı</div>
                    )}
                </div>

                <div className={styles.moreModalFooter}>
                    <S_Button
                        type="button"
                        variant="ghost"
                        color="secondary"
                        onClick={onCloseAllTabs}
                        disabled={!tabs.length}
                    >
                        Hamısını bağla
                    </S_Button>
                </div>
            </div>
        </div>
    );
};

export default MoreTabsModal;
