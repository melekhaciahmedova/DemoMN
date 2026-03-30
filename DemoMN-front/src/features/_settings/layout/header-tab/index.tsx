import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router';

import { DOtReverseIcon, HomeIcon } from '@/shared/icons';

import S_Tab from '@/ui/tab';

import S_TabNav from '../tab-navbar';
import { useTabStore } from './store/tabStore';
import styles from './style.module.css';
import MoreTabsModal from './tab-menu';

const normalizePath = (value?: string) => {
    if (!value) return '/';
    return value.startsWith('/') ? value : `/${value}`;
};

const Header_Tab: React.FC = () => {
    const navigate = useNavigate();
    const location = useLocation();

    const {
        tabs,
        removeTab,
        addTab,
        setActiveTab,
        activeTabId,
        navigateBack,
        navigateForward,
        canGoBack,
        canGoForward,
    } = useTabStore();

    const tabsWrapperRef = useRef<HTMLDivElement | null>(null);
    const moreAreaRef = useRef<HTMLDivElement | null>(null);
    const searchInputRef = useRef<HTMLInputElement | null>(null);

    const [isMoreOpen, setIsMoreOpen] = useState(false);
    const [isOverflowing, setIsOverflowing] = useState(false);
    const [search, setSearch] = useState('');

    const currentPath = useMemo(() => normalizePath(location.pathname), [location.pathname]);

    const matchedTab = useMemo(() => {
        return tabs.find((tab) => {
            const tabId = normalizePath(tab.id);
            const tabPath = normalizePath(tab.path);
            return tabId === currentPath || tabPath === currentPath;
        });
    }, [tabs, currentPath]);

    const filteredTabs = useMemo(() => {
        const query = search.trim().toLowerCase();
        if (!query) return tabs;
        return tabs.filter((tab) => tab.label.toLowerCase().includes(query));
    }, [tabs, search]);

    useEffect(() => {
        if (matchedTab) {
            if (activeTabId !== matchedTab.id) {
                setActiveTab(matchedTab.id);
            }
        } else {
            if (activeTabId !== '') {
                setActiveTab('');
            }
        }
    }, [matchedTab, activeTabId, setActiveTab]);

    useEffect(() => {
        const checkOverflow = () => {
            const el = tabsWrapperRef.current;
            if (!el) return;
            setIsOverflowing(el.scrollWidth > el.clientWidth);
        };

        checkOverflow();

        const observer = new ResizeObserver(() => checkOverflow());
        if (tabsWrapperRef.current) {
            observer.observe(tabsWrapperRef.current);
        }

        window.addEventListener('resize', checkOverflow);
        return () => {
            observer.disconnect();
            window.removeEventListener('resize', checkOverflow);
        };
    }, [tabs]);

    useEffect(() => {
        if (isMoreOpen) {
            const timer = setTimeout(() => {
                searchInputRef.current?.focus();
            }, 0);
            return () => clearTimeout(timer);
        }
        setSearch('');
    }, [isMoreOpen]);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            const target = event.target as Node;
            if (moreAreaRef.current && !moreAreaRef.current.contains(target)) {
                setIsMoreOpen(false);
            }
        };

        if (isMoreOpen) {
            document.addEventListener('mousedown', handleClickOutside);
        }
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [isMoreOpen]);

    const isHomeActive = activeTabId === '' || activeTabId === null;

    const handleCloseTab = (tabId: string) => {
        const tabIndex = tabs.findIndex((tab) => tab.id === tabId);
        if (tabIndex === -1) return;

        const closingTab = tabs[tabIndex];
        const isClosingActiveTab = activeTabId === closingTab.id;

        if (isClosingActiveTab) {
            const previousTab = tabs[tabIndex - 1];
            const nextTab = tabs[tabIndex + 1];

            removeTab(tabId);

            if (previousTab) {
                setActiveTab(previousTab.id);
                navigate(normalizePath(previousTab.path));
            } else if (nextTab) {
                setActiveTab(nextTab.id);
                navigate(normalizePath(nextTab.path));
            } else {
                setActiveTab('');
                navigate('/');
            }

            return;
        }

        removeTab(tabId);
    };

    const handleBack = () => {
        if (canGoBack()) {
            const targetId = navigateBack();
            if (targetId) {
                const tab = tabs.find((t) => t.id === targetId);
                if (tab) {
                    navigate(normalizePath(tab.path));
                    return;
                }
            }
        }
        navigate(-1);
    };

    const handleForward = () => {
        if (canGoForward()) {
            const targetId = navigateForward();
            if (targetId) {
                const tab = tabs.find((t) => t.id === targetId);
                if (tab) {
                    navigate(normalizePath(tab.path));
                    return;
                }
            }
        }
        navigate(1);
    };

    const handleTabClick = (tab: { id: string; label: string; path: string }) => {
        addTab(tab);
        navigate(normalizePath(tab.path));
        setIsMoreOpen(false);
    };

    const handleCloseAllTabs = () => {
        const allTabs = [...tabs];
        allTabs.forEach((tab) => removeTab(tab.id));
        setActiveTab('');
        setIsMoreOpen(false);
        navigate('/');
    };

    return (
        <section className={styles.header_tab_content}>
            {/* Home tab */}
            <S_Tab
                icon={<HomeIcon />}
                onClick={() => {
                    setActiveTab('');
                    navigate('/');
                }}
                selected={isHomeActive}
            />

            <S_TabNav onBack={handleBack} onForward={handleForward} />

            <div className={styles.tabsArea}>
                <div ref={tabsWrapperRef} className={styles.tabsWrapper}>
                    <div className={styles.tabs}>
                        {tabs.map((tab) => {
                            const isSelected = activeTabId === tab.id;

                            return (
                                <S_Tab
                                    key={tab.id}
                                    onClick={() => handleTabClick(tab)}
                                    closable
                                    selected={isSelected}
                                    onClose={() => handleCloseTab(tab.id)}
                                    className={`${styles.tab} ${isSelected ? styles.active : ''}`}
                                >
                                    {tab.label}
                                </S_Tab>
                            );
                        })}
                    </div>
                </div>

                {isOverflowing && (
                    <div ref={moreAreaRef} className={styles.moreArea}>
                        <button
                            type="button"
                            className={styles.moreButton}
                            onClick={() => setIsMoreOpen((prev) => !prev)}
                        >
                            <DOtReverseIcon />
                        </button>

                        <MoreTabsModal
                            tabs={filteredTabs}
                            activeTabId={activeTabId}
                            isOpen={isMoreOpen}
                            onClose={() => setIsMoreOpen(false)}
                            onTabClick={handleTabClick}
                            onCloseTab={handleCloseTab}
                            onCloseAllTabs={handleCloseAllTabs}
                        />
                    </div>
                )}
            </div>
        </section>
    );
};

export default Header_Tab;
