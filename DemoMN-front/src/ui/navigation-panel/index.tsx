import clsx from 'clsx';
import React from 'react';

import styles from './style.module.css';

export type NavigationPanelPosition = 'top' | 'bottom';

export interface NavigationItem {
    id: string;
    label: string;
    onClick: () => void;
}

interface NavigationPanelProps {
    position?: NavigationPanelPosition;
    items: NavigationItem[];
}

const NavigationPanel: React.FC<NavigationPanelProps> = ({ position = 'top', items }) => {
    return (
        <div className={clsx(styles.wrapper, position === 'top' && styles.top, position === 'bottom' && styles.bottom)}>
            <div className={styles.items}>
                {items.map((item) => (
                    <button key={item.id} className={styles.item} onClick={item.onClick} type="button">
                        {item.label}
                    </button>
                ))}
            </div>

            <button className={styles.moreButton} type="button" onClick={() => console.log('More clicked')}>
                …
            </button>
        </div>
    );
};

export default NavigationPanel;
