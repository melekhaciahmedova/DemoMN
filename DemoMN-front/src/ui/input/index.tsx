import { forwardRef, useEffect, useMemo, useRef, useState } from 'react';

import { Field } from '@ark-ui/react/field';

import S_FieldWrapper from '@/shared/field/field-wrapper';
import { cls } from '@/shared/utils';

import { EOftenIconType, renderOftenIcon } from '../often-icons/OftenIcons';
import S_Tooltip from '../tooltip';
import { I_InputProps } from './input-types';
import styles from './input.module.css';

function measureTextWidth(text: string, element: HTMLElement) {
    const style = getComputedStyle(element);
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) return 0;
    ctx.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
    return ctx.measureText(text).width;
}

const S_Input = forwardRef<HTMLInputElement, I_InputProps>((props, ref) => {
    const {
        size = '32',
        icons = [],
        icon,
        leftIcon,
        rightIcon,
        state = 'default',
        className,
        autoComplete = 'off',
        placeholder,
        description,
        labelPosition = 'top',
        col = 1,
        row = 1,
        labelColSpan = 3,
        inputColSpan = 9,
        rowSpan = 1,
        errorText,
        ...rest
    } = props;

    const normalizedIcons = (icons || []).map((i: any) => ({
        ...i,
        node: i.node ?? renderOftenIcon(i.type),
    }));

    const finalIcons = [
        ...normalizedIcons,
        ...(icon ? [icon] : []),
        ...(leftIcon ? [{ ...leftIcon, position: 'left' as const }] : []),
        ...(rightIcon ? [{ ...rightIcon, position: 'right' as const }] : []),
    ];

    const leftIcons = finalIcons.filter((i) => i.position === 'left');
    const rightIcons = finalIcons.filter((i) => i.position === 'right');

    const hasInlineLeft = leftIcons.some((i) => i.style !== 'outline');
    const hasInlineRight = rightIcons.some((i) => i.style !== 'outline');

    const inputClasses = cls(
        styles.input,
        styles[`size-${size}`],
        hasInlineLeft && styles['icon-left'],
        hasInlineRight && styles['icon-right'],
        className
    );

    const inputRef = useRef<HTMLInputElement | null>(null);
    const [isOverflow, setIsOverflow] = useState(false);

    const setRefs = (node: HTMLInputElement) => {
        inputRef.current = node;
        if (typeof ref === 'function') ref(node);
        else if (ref) (ref as any).current = node;
    };

    useEffect(() => {
        const el = inputRef.current;
        if (!el) return;

        const checkOverflow = () => {
            const el = inputRef.current;
            if (!el) return;

            const text = el.value || placeholder || '';
            const textWidth = measureTextWidth(text, el);

            const rect = el.getBoundingClientRect();
            const style = getComputedStyle(el);

            const available = rect.width - parseFloat(style.paddingLeft || '0') - parseFloat(style.paddingRight || '0');

            const overflow = textWidth > available;

            setIsOverflow(overflow);
        };
        checkOverflow();

        const ro = new ResizeObserver(checkOverflow);
        ro.observe(el);

        el.addEventListener('input', checkOverflow);

        return () => {
            ro.disconnect();
            el.removeEventListener('input', checkOverflow);
        };
    }, [placeholder, size, leftIcons.length, rightIcons.length]);

    const renderInput = () => (
        <div className={styles.inputWrapper}>
            {leftIcons
                .filter((i) => i.style === 'outline')
                .map((i, idx) => (
                    <button
                        key={idx}
                        type="button"
                        className={cls(styles.icon, styles.outline, styles.left)}
                        onClick={i.onClick}
                    >
                        {i.node}
                    </button>
                ))}

            <div className={styles.inputContainer}>
                {leftIcons
                    .filter((i) => i.style !== 'outline')
                    .map((i, idx) => (
                        <button
                            key={idx}
                            type="button"
                            className={cls(styles.icon, styles.inline, styles.left)}
                            onClick={i.onClick}
                        >
                            {i.node}
                        </button>
                    ))}

                {isOverflow ? (
                    <S_Tooltip content={inputRef.current?.value || placeholder || ''} position="top">
                        <div className={styles.tooltipWrapper}>
                            <Field.Input
                                ref={setRefs}
                                {...rest}
                                placeholder={placeholder}
                                autoComplete={autoComplete}
                                className={inputClasses}
                            />
                        </div>
                    </S_Tooltip>
                ) : (
                    <Field.Input
                        ref={setRefs}
                        {...rest}
                        placeholder={placeholder}
                        autoComplete={autoComplete}
                        className={inputClasses}
                    />
                )}

                {rightIcons
                    .filter((i) => i.style !== 'outline')
                    .map((i, idx) => (
                        <button
                            key={idx}
                            type="button"
                            className={cls(styles.icon, styles.inline, styles.right)}
                            onClick={i.onClick}
                        >
                            {i.node}
                        </button>
                    ))}
            </div>

            {rightIcons
                .filter((i) => i.style === 'outline')
                .map((i, idx) => (
                    <button
                        key={idx}
                        type="button"
                        className={cls(styles.icon, styles.outline, styles.right)}
                        onClick={i.onClick}
                    >
                        {i.node}
                    </button>
                ))}
        </div>
    );

    return (
        <S_FieldWrapper
            {...rest}
            state={state}
            description={description}
            labelPosition={labelPosition}
            col={col}
            errorText={errorText}
            row={row}
            labelColSpan={labelColSpan}
            inputColSpan={inputColSpan}
            rowSpan={rowSpan}
        >
            {renderInput()}
        </S_FieldWrapper>
    );
});

export default S_Input;
