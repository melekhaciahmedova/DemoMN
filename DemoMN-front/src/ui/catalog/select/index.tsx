import React, { forwardRef, useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';

import * as DropdownMenu from '@radix-ui/react-dropdown-menu';

import { CloseIcon, CopyIcon, DirectionDownIcon, RemoveIcon, SearchIcon } from '@/shared/icons';
import { cls } from '@/shared/utils';

import { S_Button, S_Checkbox } from '@/ui';
import S_Chips from '@/ui/chips';
import S_Input from '@/ui/input';

import styles from './select.module.css';

type Size = '52' | '48' | '44' | '36' | '24' | '28' | '32';
type SelectFontSize = '52' | '48' | '44' | '36' | '24' | '12' | '28';

export type CatalogSelectProps<T> = {
    items: T[];
    getKey: (item: T) => string;
    getLabel: (item: T) => string;
    multiple?: boolean;
    selected: T[] | T | null;
    placeholder?: string;
    onChange: (selection: T[] | T | null) => void;
    onViewAll?: () => void;
    showMore?: boolean;
    label?: string;
    description?: string;
    disabled?: boolean;
    state: 'success' | 'error' | 'default';
    size?: Size;
    searchItems?: boolean;
    clearable?: boolean;
    customStyle?: React.CSSProperties;
    selectFontSize?: SelectFontSize;
    className?: string;
    hasLabel?: boolean;
    autoComplete?: string;
    col?: number;
    row?: number;
    labelColSpan?: number;
    inputColSpan?: number;
    rowSpan?: number;
    labelGap?: number;
    defaultValue?: T[] | T | null;
    leftIcon?: any;
    icon?: any;
    icons?: Array<{
        node: React.ReactNode;
        position: 'left' | 'right';
        onClick?: () => void;
        style?: 'outline' | 'inline';
    }>;
    labelPosition?: 'top' | 'left' | 'right';
    onScrollEnd?: () => void;
    isLoading?: boolean;
    hasMore?: boolean;
};

export const CatalogSelect = forwardRef<HTMLDivElement, CatalogSelectProps<any>>(function CatalogSelect<T>(
    {
        items,
        getKey,
        getLabel,
        multiple = false,
        selected,
        placeholder = 'Seçin',
        onChange,
        onViewAll,
        showMore = false,
        label,
        defaultValue,
        hasLabel,
        description,
        disabled = false,
        state = 'default',
        searchItems = true,
        clearable = true,
        size = '32',
        labelGap = 24,
        rowSpan,
        col,
        row,
        labelColSpan,
        inputColSpan,
        icon,
        icons,
        labelPosition = 'top',
        customStyle,
        onScrollEnd,
        isLoading,
        hasMore,
    }: CatalogSelectProps<T>,
    ref: any
) {
    const [open, setOpen] = useState(false);
    const [search, setSearch] = useState('');
    const [dropdownWidth, setDropdownWidth] = useState(0);

    const selectedArray: T[] = multiple ? (Array.isArray(selected) ? selected : selected ? [selected] : []) : [];
    const [visibleCount, setVisibleCount] = useState(selectedArray.length || 1);
    const overflowCount = multiple ? selectedArray.length - visibleCount : 0;

    const containerRef = useRef<HTMLDivElement>(null);
    const triggerRef = useRef<HTMLDivElement>(null);
    const measureRefs = useRef<Array<HTMLDivElement | null>>([]);
    const searchInputRef = useRef<HTMLInputElement>(null);
    const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
        const { scrollTop, scrollHeight, clientHeight } = e.currentTarget;

        if (scrollHeight - scrollTop - clientHeight < 40 && hasMore && !isLoading) {
            onScrollEnd?.();
        }
    };
    const filtered = items?.filter(
        (i) => !search.trim() || getLabel(i).toLowerCase().includes(search.trim().toLowerCase())
    );

    const toggleItem = useCallback(
        (item: T) => {
            if (!multiple) {
                onChange(item);
                setOpen(false);
                return;
            }
            const exists = selectedArray.some((i) => getKey(i) === getKey(item));
            onChange(exists ? selectedArray.filter((i) => getKey(i) !== getKey(item)) : [...selectedArray, item]);
        },
        [multiple, selectedArray, getKey, onChange]
    );

    const clearSelection = () => {
        onChange(multiple ? [] : null);
    };

    const removeOverflow = () => {
        onChange(selectedArray.slice(0, visibleCount));
    };

    useLayoutEffect(() => {
        if (!multiple || !triggerRef.current) return;
        const containerWidth = triggerRef.current.clientWidth - 52;
        let used = 0;
        let count = 0;

        measureRefs.current.forEach((el) => {
            if (!el) return;
            const w = el.clientWidth;
            if (used + w + 16 <= containerWidth) {
                used += w + 16 + 8;
                count++;
            }
        });

        setVisibleCount(count || 1);
    }, [selectedArray, multiple]);

    const handleResize = useCallback(() => {
        if (triggerRef.current) {
            setDropdownWidth(triggerRef.current.clientWidth);
        }
    }, []);

    useEffect(() => {
        if (triggerRef.current) {
            setDropdownWidth(triggerRef.current.clientWidth);
        }
    }, [triggerRef.current]);

    useEffect(() => {
        handleResize();
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, [handleResize]);

    useEffect(() => {
        if (open && searchInputRef.current) {
            searchInputRef.current.focus();
        }
    }, [open]);

    let isCompleted = false;
    if (multiple) {
        isCompleted = selectedArray.length > 0;
    } else {
        isCompleted = Boolean(selected);
    }

    const getTriggerLabel = () => {
        if (multiple && selectedArray.length > 0) {
            return '';
        }

        if (!multiple && selected && !Array.isArray(selected)) {
            return getLabel(selected);
        }

        return '';
    };

    const getTriggerContent = () => {
        if (multiple && selectedArray.length > 0) {
            return selectedArray
                .slice(0, visibleCount)
                .map((item) => (
                    <S_Chips
                        key={getKey(item)}
                        label={getLabel(item)}
                        type="outlined-fill"
                        onRightIconClick={() => toggleItem(item)}
                        rightIcon={<RemoveIcon width={14} height={14} />}
                    />
                ));
        }
        return null;
    };

    const getLabelWidth = (labelColSpan: number, inputColSpan: number, gap: number) => `
  calc(
    (100% - ${(labelColSpan + inputColSpan - 1) * gap}px)
    / ${labelColSpan + inputColSpan}
    * ${labelColSpan}
    + ${(labelColSpan - 1) * gap}px
  )
`;

    return (
        <div ref={ref} className={styles.wrapper}>
            <div
                style={
                    labelPosition === 'left'
                        ? { display: 'flex', alignItems: 'flex-start', gap: labelGap, width: '100%' }
                        : { width: '100%' }
                }
            >
                {label && (
                    <label
                        className={cls(styles.label, disabled && styles.disabled)}
                        style={
                            labelPosition === 'left'
                                ? {
                                      whiteSpace: 'nowrap',
                                      marginTop: '8px',
                                      minWidth: getLabelWidth(labelColSpan!, inputColSpan!, labelGap!),
                                      flexShrink: 0,
                                  }
                                : {}
                        }
                    >
                        {label}
                    </label>
                )}

                <div style={labelPosition === 'left' ? { flex: 1 } : {}}>
                    <div
                        style={{
                            position: 'absolute',
                            visibility: 'hidden',
                            height: 2,
                            width: '100%',
                            overflow: 'hidden',
                            left: 0,
                            top: 0,
                            display: 'flex',
                            gap: 4,
                        }}
                    >
                        {selectedArray.map((item, idx) => (
                            <div ref={(el) => (measureRefs.current[idx] = el)} key={getKey(item)}>
                                <S_Chips
                                    label={getLabel(item)}
                                    type="outlined-fill"
                                    rightIcon={<RemoveIcon width={14} height={14} />}
                                />
                            </div>
                        ))}
                    </div>

                    <DropdownMenu.Root open={open} onOpenChange={setOpen}>
                        <DropdownMenu.Trigger asChild disabled={disabled}>
                            <div
                                ref={triggerRef}
                                style={{
                                    ...customStyle,
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '8px',
                                    width: '100%',
                                }}
                            >
                                {multiple && selectedArray.length > 0 ? (
                                    <div
                                        style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '8px',
                                            flex: 1,
                                            flexWrap: 'wrap',
                                            minHeight:
                                                size === '28'
                                                    ? '28px'
                                                    : size === '32'
                                                      ? '32px'
                                                      : size === '36'
                                                        ? '36px'
                                                        : size === '44'
                                                          ? '44px'
                                                          : '28px',
                                            paddingLeft: '12px',
                                            paddingRight: '12px',
                                            borderRadius: '8px',
                                            border: `1px solid ${state === 'error' ? 'var(--border-negative, #f44336)' : state === 'success' ? 'var(--border-positive, #38c172)' : 'var(--border-tertiary, #ccc)'}`,
                                            backgroundColor: disabled
                                                ? 'var(--background-disabled, #f3f3f3)'
                                                : 'var(--background-primary, #fff)',
                                            cursor: disabled ? 'not-allowed' : 'pointer',
                                            opacity: disabled ? 0.6 : 1,
                                        }}
                                    >
                                        {getTriggerContent()}
                                        {overflowCount > 0 && (
                                            <S_Chips
                                                label={`+${overflowCount}`}
                                                type="outlined-fill"
                                                onRightIconClick={(e) => {
                                                    e.stopPropagation();
                                                    removeOverflow();
                                                }}
                                                rightIcon={<RemoveIcon width={14} height={14} />}
                                            />
                                        )}
                                        <div style={{ flex: 1 }} />
                                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                            {clearable && (
                                                <span
                                                    role="button"
                                                    tabIndex={0}
                                                    aria-label="Clear selection"
                                                    onPointerDown={(e) => {
                                                        e.preventDefault();
                                                        e.stopPropagation();
                                                    }}
                                                    onClick={(e) => {
                                                        e.preventDefault();
                                                        e.stopPropagation();
                                                        clearSelection();
                                                    }}
                                                    onKeyDown={(e) => {
                                                        if (e.key === 'Enter' || e.key === ' ') {
                                                            e.preventDefault();
                                                            e.stopPropagation();
                                                            clearSelection();
                                                        }
                                                    }}
                                                >
                                                    <CloseIcon color="var(--content-tertiary)" />
                                                </span>
                                            )}
                                            <DirectionDownIcon
                                                color="var(--content-tertiary)"
                                                style={{
                                                    transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
                                                    transition: 'transform 0.2s',
                                                }}
                                            />
                                        </div>
                                    </div>
                                ) : (
                                    <S_Input
                                        hasLabel
                                        value={getTriggerLabel()}
                                        placeholder={isCompleted ? '' : placeholder}
                                        disabled={disabled}
                                        state={state}
                                        size={size}
                                        readOnly
                                        onClick={() => !disabled && setOpen(!open)}
                                        rightIcon={{
                                            node: (
                                                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                                    {clearable && selected && (
                                                        <span
                                                            role="button"
                                                            tabIndex={0}
                                                            aria-label="Clear selection"
                                                            onPointerDown={(e) => {
                                                                e.preventDefault();
                                                                e.stopPropagation();
                                                            }}
                                                            onClick={(e) => {
                                                                e.preventDefault();
                                                                e.stopPropagation();
                                                                clearSelection();
                                                            }}
                                                            onKeyDown={(e) => {
                                                                if (e.key === 'Enter' || e.key === ' ') {
                                                                    e.preventDefault();
                                                                    e.stopPropagation();
                                                                    clearSelection();
                                                                }
                                                            }}
                                                        >
                                                            <CloseIcon color="var(--content-tertiary)" />
                                                        </span>
                                                    )}
                                                    <DirectionDownIcon
                                                        color="var(--content-tertiary)"
                                                        style={{
                                                            transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
                                                            transition: 'transform 0.2s',
                                                        }}
                                                        width={16}
                                                        height={16}
                                                    />
                                                </div>
                                            ),
                                            position: 'right',
                                            onClick: () => setOpen(!open),
                                        }}
                                        icons={icons}
                                    />
                                )}
                            </div>
                        </DropdownMenu.Trigger>

                        <DropdownMenu.Portal>
                            <DropdownMenu.Content
                                sideOffset={4}
                                align="start"
                                className={styles.dropdown}
                                style={{ width: dropdownWidth }}
                            >
                                <div className={styles.searchHeader}>
                                    {searchItems && (
                                        <div className={styles.searchBox}>
                                            <S_Input
                                                hasLabel
                                                ref={searchInputRef}
                                                value={search}
                                                onChange={(e) => setSearch(e.target.value)}
                                                onKeyDown={(e) => e.stopPropagation()}
                                                placeholder="Axtar"
                                                rightIcon={{
                                                    node: <SearchIcon width={16} height={16} />,
                                                    onClick: () => {},
                                                    style: 'outline',
                                                    position: 'right',
                                                }}
                                                size={size}
                                                state={state}
                                            />
                                        </div>
                                    )}

                                    {showMore && (
                                        <S_Button
                                            type="button"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                setOpen(false);
                                                onViewAll?.();
                                            }}
                                            variant="primary"
                                            color="primary"
                                            size={size}
                                        >
                                            Hamısı
                                        </S_Button>
                                    )}
                                </div>

                                <div className={styles.optionsList} onScroll={handleScroll}>
                                    {' '}
                                    {filtered?.length > 0 ? (
                                        filtered?.map((item) => {
                                            const key = getKey(item);
                                            const itemLabel = getLabel(item);
                                            const isSelected = multiple
                                                ? selectedArray.some((i) => getKey(i) === key)
                                                : selected !== null &&
                                                  !Array.isArray(selected) &&
                                                  getKey(selected) === key;

                                            return multiple ? (
                                                <DropdownMenu.Item
                                                    key={key}
                                                    onSelect={(e) => {
                                                        e.preventDefault();
                                                        toggleItem(item);
                                                    }}
                                                    className={cls(styles.selectOption, isSelected && styles.selected)}
                                                >
                                                    <S_Checkbox
                                                        checked={isSelected}
                                                        onPointerDownCapture={(e) => e.preventDefault()}
                                                        label={itemLabel}
                                                    />
                                                </DropdownMenu.Item>
                                            ) : (
                                                <DropdownMenu.Item
                                                    key={key}
                                                    className={cls(
                                                        styles.optionLabel,
                                                        styles.selectOption,
                                                        isSelected && styles.selected
                                                    )}
                                                    onClick={() => toggleItem(item)}
                                                >
                                                    {itemLabel}
                                                </DropdownMenu.Item>
                                            );
                                        })
                                    ) : (
                                        <div className={styles.noResult}>Tapılmadı</div>
                                    )}
                                </div>
                            </DropdownMenu.Content>
                        </DropdownMenu.Portal>
                    </DropdownMenu.Root>

                    {description && (
                        <span
                            className={cls(styles.description, disabled && styles.disabled, styles[`state-${state}`])}
                        >
                            {description}
                        </span>
                    )}
                </div>
            </div>
        </div>
    );
});
