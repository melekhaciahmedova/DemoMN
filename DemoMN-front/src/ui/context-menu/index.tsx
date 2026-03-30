'use client';

import React from 'react';

import { Menu } from '@ark-ui/react/menu';
import type { Placement } from '@floating-ui/dom';

import { MoreIcon } from '@/shared/icons';
import { cls } from '@/shared/utils';

import styles from './context-menu.module.css';

type BaseItem = {
    label: React.ReactNode;
    value: string;
    leftIcon?: React.ReactNode;
    rightIcon?: React.ReactNode;
    disabled?: boolean;
    active?: boolean;
    className?: string;
    onClick?: (context?: unknown) => void;
};

export interface ContextMenuProps<TContext = unknown> {
    context?: TContext;
    items: BaseItem[];

    /** controlled */
    open?: boolean;
    onClose?: () => void;

    /** right click position */
    anchorPoint?: { x: number; y: number };

    /** optional trigger (3 dots üçün qalır) */
    trigger?: React.ReactNode;

    className?: string;
    contentClassName?: string;
    itemClassName?: string;
    placement?: Placement;
}

const ContextMenu = <TContext,>({
    context,
    items,
    open,
    onClose,
    anchorPoint,
    trigger,

    className,
    contentClassName,
    itemClassName,
    placement = 'bottom-end',
}: ContextMenuProps<TContext>) => {
    return (
        <Menu.Root
            open={open}
            onOpenChange={(o) => {
                if (!o) onClose?.();
            }}
            onInteractOutside={() => onClose?.()}
            onEscapeKeyDown={() => onClose?.()}
            positioning={
                anchorPoint
                    ? {
                          strategy: 'fixed',
                          placement,
                          getAnchorRect: () => ({
                              x: anchorPoint.x,
                              y: anchorPoint.y,
                              width: 0,
                              height: 0,
                              top: anchorPoint.y,
                              left: anchorPoint.x,
                              right: anchorPoint.x,
                              bottom: anchorPoint.y,
                          }),
                      }
                    : { placement }
            }
        >
            {/* trigger yalnız lazım olanda */}
            {trigger && <Menu.Trigger asChild>{trigger}</Menu.Trigger>}

            <Menu.Positioner>
                <div className={cls(styles.wrapper, className)}>
                    <Menu.Content className={cls(styles.menu, contentClassName)}>
                        {items.map((it) => (
                            <Menu.Item
                                key={it.value}
                                value={it.value}
                                disabled={it.disabled}
                                className={cls(
                                    styles.item,
                                    it.active && styles.itemActive,
                                    it.disabled && styles.itemDisabled,
                                    itemClassName,
                                    it.className
                                )}
                                onClick={() => {
                                    it.onClick?.(context);
                                    onClose?.();
                                }}
                            >
                                <span className={styles.iconLeft}>{it.leftIcon}</span>
                                <span className={styles.label}>{it.label}</span>
                                <span className={styles.iconRight}>{it.rightIcon}</span>
                            </Menu.Item>
                        ))}
                    </Menu.Content>
                </div>
            </Menu.Positioner>
        </Menu.Root>
    );
};

export default ContextMenu;
