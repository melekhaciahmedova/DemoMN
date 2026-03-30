import { cls } from '@/shared/utils';

import styles from './style.module.css';

export interface FormTabItem {
    key: string;
    label: React.ReactNode;
    hasNotification?: boolean;
}

interface Props {
    tabs: FormTabItem[];
    active: string;
    onChange: (key: string) => void;
    className?: string;
    notificationKeys?: string[];
}

const S_FormTab = ({ tabs, active, onChange, className, notificationKeys = [] }: Props) => {
    return (
        <div className={cls(styles.root, className)}>
            {tabs.map((tab) => (
                <button
                    key={tab.key}
                    type="button"
                    onClick={() => onChange(tab.key)}
                    className={cls(
                        styles.tab,
                        active === tab.key && styles.active,
                        notificationKeys.includes(tab.key) && styles.withNotification
                    )}
                >
                    {tab.label}
                </button>
            ))}
        </div>
    );
};

export default S_FormTab;
