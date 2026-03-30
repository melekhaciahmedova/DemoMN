import { FC, ReactNode, useEffect, useState } from 'react';

import { cls } from '@/shared/utils';

import styles from './accordion.module.css';

interface AccordionProps {
    title: ReactNode;
    children: ReactNode;
    open?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
    className?: string;
}

const S_Accordion: FC<AccordionProps> = ({ title, children, open, defaultOpen = false, onOpenChange, className }) => {
    const isControlled = open !== undefined;
    const [internalOpen, setInternalOpen] = useState(defaultOpen);

    const currentOpen = isControlled ? open : internalOpen;

    const toggle = () => {
        const next = !currentOpen;

        if (!isControlled) {
            setInternalOpen(next);
        }

        onOpenChange?.(next);
    };

    return (
        <div className={cls(styles.accordion, className)}>
            <button className={styles.header} onClick={toggle} aria-expanded={currentOpen}>
                <span className={styles.left}>
                    <span className={cls(styles.chevron, currentOpen && styles.chevronOpen)} />
                    <span className={styles.title}>{title}</span>
                    <span className={styles.line} />
                </span>
            </button>

            <div className={cls(styles.content, currentOpen && styles.contentOpen)}>
                <div className={styles.inner}>{children}</div>
            </div>
        </div>
    );
};

export default S_Accordion;
