import { FC, ReactNode } from 'react';

import { Dialog, DialogRootProps } from '@ark-ui/react/dialog';
import { Portal } from '@ark-ui/react/portal';

import { CloseIcon } from '@/shared/icons';
import { cls } from '@/shared/utils';

import styles from './modal.module.css';

export type ModalSize = 'large' | 'small' | 'medium' | 'extraLarge';

export interface ModalProps extends DialogRootProps {
    title?: ReactNode;
    size?: ModalSize;
    className?: string;
    children?: ReactNode;
    open: boolean;
    id?: any;
    withBackdrop?: boolean;
    inline?: boolean;
    width?: number | string;
    height?: number | string;
}

const Modal: FC<ModalProps> = ({
    title,
    size = 'large',
    className,
    children,
    open = false,
    id,
    inline = false,
    width,
    height,
    ...props
}) => {
    const modalClasses = cls(styles.dialogPositioner, styles[`${size}Size`], className);

    const style = {
        width,
        height,
    };

    if (inline) {
        return (
            <div className={modalClasses} style={style}>
                {title && (
                    <div className={styles.dialogTitle}>
                        <div className={styles.title_icon}>{title}</div>
                        <button className={styles.closeButton} onClick={() => props.onOpenChange?.({ open: false })}>
                            <CloseIcon />
                        </button>
                    </div>
                )}
                {children}
            </div>
        );
    }

    return (
        <Dialog.Root open={Boolean(id) || open} {...props}>
            <Portal>
                <Dialog.Backdrop className={styles.dialogBackdrop} />
                <Dialog.Positioner className={modalClasses}>
                    <Dialog.Content className={styles.dialogContent} style={style}>
                        {title && (
                            <Dialog.Title className={styles.dialogTitle}>
                                <div className={styles.title_icon}>{title}</div>
                                <Dialog.CloseTrigger className={styles.closeButton}>
                                    <CloseIcon />
                                </Dialog.CloseTrigger>
                            </Dialog.Title>
                        )}
                        {children}
                    </Dialog.Content>
                </Dialog.Positioner>
            </Portal>
        </Dialog.Root>
    );
};

export default Modal;
