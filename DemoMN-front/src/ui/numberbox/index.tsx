import React, { forwardRef, useCallback, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

import { CalculatorIcon } from '@/shared/icons';

import S_Calculator from '../calculator';
import S_Input from '../input';
import { I_InputProps } from '../input/input-types';
import styles from './style.module.css';

export interface I_NumberBoxProps extends Omit<I_InputProps, 'value'> {
    value?: number | string;
    numberType?: 'integer' | 'decimal';
    useGrouping?: boolean;
    groupSeparator?: ' ' | '.';
    decimalLimit?: number;
    onNumberChange?: (value: number | string) => void;
    col?: number | string;
    row?: number | string;
    labelPosition?: 'top' | 'left';
    inputColSpan: number;
}

const S_NumberBox = forwardRef<HTMLInputElement, I_NumberBoxProps>((props, ref) => {
    const {
        value,
        numberType = 'decimal',
        useGrouping = false,
        groupSeparator = ' ',
        decimalLimit = 2,
        onNumberChange,
        onChangeInput,
        labelPosition = 'top',
        onChange,
        col,
        row,
        inputColSpan,
        ...rest
    } = props;

    const [internalValue, setInternalValue] = useState<string>('');
    const [calculatorValue, setCalculatorValue] = useState('0');

    const inputRef = React.useRef<HTMLDivElement>(null);
    const [calculatorOpen, setCalculatorOpen] = useState(false);
    const [position, setPosition] = useState({ top: 0, left: 0 });
    const calculatorRef = React.useRef<HTMLDivElement>(null);

    const formatDisplayValue = useCallback(
        (val: number | string | undefined | null) => {
            if (val === undefined || val === null || val === '') return '';

            let str = val.toString().replace(/ /g, '');

            if (groupSeparator !== '.') {
                str = str.replace('.', ',');
            }

            const isEndsWithComma = str.endsWith(',') || str.endsWith('.');

            const parts = str.split(',');

            let integerPart = parts[0].replace(/\D/g, '');
            let decimalPart = parts[1];

            if (useGrouping) {
                integerPart = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, groupSeparator);
            }

            if (numberType === 'integer') return integerPart;

            if (isEndsWithComma && !decimalPart) {
                return `${integerPart},`;
            }

            if (decimalPart !== undefined) {
                const limitedDecimal = decimalPart.slice(0, decimalLimit);
                return `${integerPart},${limitedDecimal}`;
            }

            return integerPart;
        },
        [useGrouping, groupSeparator, decimalLimit, numberType]
    );

    const normalizeToBackend = (displayValue: string) => {
        if (!displayValue) return '';

        let cleaned = displayValue.replace(new RegExp(`\\${groupSeparator}`, 'g'), '');

        cleaned = cleaned.replace(',', '.');

        return cleaned;
    };

    useEffect(() => {
        if (value === undefined || value === null || value === '') {
            setInternalValue('0');
            setCalculatorValue('0');

            onNumberChange?.(0);

            onChange?.({
                target: { value: '0' },
            } as React.ChangeEvent<HTMLInputElement>);

            return;
        }

        const formatted = formatDisplayValue(value);
        setInternalValue(formatted);
        setCalculatorValue(formatted.replace(',', '.'));
    }, [value, formatDisplayValue]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        let inputValue = e.target.value;

        const firstComma = inputValue.indexOf(',');

        if (firstComma !== -1) {
            const before = inputValue.slice(0, firstComma);
            const after = inputValue.slice(firstComma + 1).replace(/,/g, '');

            inputValue = before + ',' + after;
        }

        const cleanInput = inputValue.replace(/[^0-9,]/g, '');
        const parts = cleanInput.split(',');
        if (parts[1] !== undefined && parts[1].length > decimalLimit) {
            return;
        }

        let formattedValue = cleanInput;

        if (useGrouping) {
            const parts = cleanInput.split(',');

            parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ' ');

            formattedValue = parts.join(',');
        }

        setInternalValue(formattedValue);

        onNumberChange?.(formattedValue);

        onChange?.({
            target: { value: formattedValue },
        } as React.ChangeEvent<HTMLInputElement>);
    };
    const handleCalculatorOpen = () => {
        if (!inputRef.current) return;

        const rect = inputRef.current.getBoundingClientRect();

        const CALC_WIDTH = 300;
        const GAP = 48;

        const viewportWidth = window.innerWidth;

        let left = rect.right + GAP;

        if (left + CALC_WIDTH > viewportWidth) {
            left = rect.left - CALC_WIDTH - GAP;
        }

        if (left < GAP) {
            left = viewportWidth - CALC_WIDTH - GAP;
        }

        let top = rect.top;

        if (top < GAP) top = GAP;

        const CALC_HEIGHT = 360;
        if (top + CALC_HEIGHT > window.innerHeight) {
            top = window.innerHeight - CALC_HEIGHT - GAP;
        }
        setPosition({ top, left });
        setCalculatorOpen(true);
    };

    const handleCalculatorSubmit = (calculatedValue: string) => {
        const formattedValue = formatDisplayValue(calculatedValue.replace('.', ','));
        setInternalValue(formattedValue);

        const backendValue = normalizeToBackend(formattedValue);

        if (onNumberChange) {
            onNumberChange(numberType === 'decimal' ? backendValue : backendValue.replace('.', ''));
        }
        if (onChange) {
            const syntheticEvent = {
                target: { value: formattedValue },
            } as React.ChangeEvent<HTMLInputElement>;
            onChange(syntheticEvent);
        }

        setCalculatorOpen(false);
    };
    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            const target = e.target as Node;

            if (calculatorOpen && !inputRef.current?.contains(target) && !calculatorRef.current?.contains(target)) {
                setCalculatorOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [calculatorOpen]);
    const handleBlur = () => {
        if (!internalValue || internalValue.trim() === '' || internalValue.trim() == '0') {
            setInternalValue('0');
            setCalculatorValue('0');

            onNumberChange?.(0);

            onChange?.({
                target: { value: '0' },
            } as React.ChangeEvent<HTMLInputElement>);
        }
    };

    return (
        <>
            <S_Input
                {...rest}
                ref={inputRef}
                type="text"
                value={internalValue}
                onChange={handleChange}
                onChangeInput={handleChange}
                labelPosition={labelPosition}
                icons={[
                    {
                        node: <CalculatorIcon />,
                        position: 'right',
                        style: 'outline',
                        onClick: handleCalculatorOpen,
                    },
                ]}
                col={col}
                onBlur={handleBlur}
                row={row}
                inputColSpan={inputColSpan}
                onKeyDown={(e: any) => {
                    if (e.key === 'ArrowUp' || e.key === 'ArrowDown') e.preventDefault();
                }}
            />

            {calculatorOpen &&
                createPortal(
                    <div
                        ref={calculatorRef}
                        className={styles.calculatorContainer}
                        style={{
                            position: 'fixed',
                            top: position.top,
                            left: position.left,
                            zIndex: 9999,
                        }}
                    >
                        <S_Calculator
                            value={calculatorValue}
                            onChange={setCalculatorValue}
                            onSubmit={handleCalculatorSubmit}
                        />
                    </div>,
                    document.body
                )}
        </>
    );
});

S_NumberBox.displayName = 'NumberBox';
export default S_NumberBox;
