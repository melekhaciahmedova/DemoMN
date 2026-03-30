import clsx from 'clsx';
import React from 'react';

import { OutlineStartIcon, StarIcon, StarIconFill } from '@/shared/icons';

import styles from './style.module.css';

export type HeaderPanelIconState = 'default' | 'selected';

export interface HeaderPanelProps {
    label: string;
    iconState?: HeaderPanelIconState;
    onClick?: () => void;
}

export const HeaderPanel: React.FC<HeaderPanelProps> = ({ label, iconState = 'default', onClick }) => {
    const Icon = iconState === 'selected' ? StarIconFill : OutlineStartIcon;
    return (
        <div className={clsx(styles.container, styles[`state-${iconState}`])} onClick={onClick}>
            <div className={clsx(styles.iconWrapper, styles[`iconWrapper-${iconState}`])}>
                <Icon className={clsx(styles.icon, styles[`icon-${iconState}`])} />
            </div>

            <span className={styles.label}>{label}</span>
        </div>
    );
};

export default HeaderPanel;
