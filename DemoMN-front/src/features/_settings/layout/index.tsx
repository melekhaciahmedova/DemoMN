import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router';

import Header_Content from './header-content';
import Header_Tab from './header-tab';
import { useTabStore } from './header-tab/store/tabStore';
import styles from './layout.module.css';
import Settings_Layout from './settings-layout';

const Header = () => {
    const { tabs, activeTabId, removeTab, setActiveTab } = useTabStore();
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        const currentTab = tabs.find((t) => t.path === location.pathname);
        if (currentTab) {
            setActiveTab(currentTab.id);
        }
    }, [location.pathname, tabs, setActiveTab]);

    const handleTabClose = (id: string, e?: React.MouseEvent) => {
        if (e) e.stopPropagation();

        removeTab(id);

        if (activeTabId === id) {
            const remainingTabs = tabs.filter((t) => t.id !== id);
            if (remainingTabs.length > 0) {
                const nextTab = remainingTabs[remainingTabs.length - 1];
                navigate(nextTab.path);
            } else {
                navigate('/');
            }
        }
    };

    return (
        <header className={styles.header}>
            <Header_Content />
            <Header_Tab
                tabs={tabs.map((tab) => ({
                    id: tab.id,
                    label: tab.label,
                    active: tab.id === activeTabId,
                    closable: true,
                    onClick: () => {
                        setActiveTab(tab.id);
                        navigate(tab.path);
                    },
                }))}
                onTabClose={handleTabClose}
            />
        </header>
    );
};

export default function S_layout() {
    return (
        <>
            <Header />
            <Settings_Layout />
        </>
    );
}
