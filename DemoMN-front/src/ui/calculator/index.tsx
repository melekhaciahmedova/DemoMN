import { FC, useCallback, useEffect, useMemo, useState } from 'react';

import { cls } from '@/shared/utils';

import S_Button from '../button';
import S_Input from '../input';
import styles from './calculator.module.css';

type Operator = '+' | '-' | '*' | '/';

interface CalculatorProps {
    value?: string;
    defaultValue?: string;
    onChange?: (value: string) => void;
    onSubmit?: (value: string) => void;
    disabled?: boolean;
    className?: string;
}

const KEYS = [
    ['7', '8', '9', '+', '+/-', 'C'],
    ['4', '5', '6', '-', '%', 'CE'],
    ['1', '2', '3', '*', '1/x', '←'],
    ['0', '00', '.', '/', '=', 'OK'],
];
const KEYBOARD_MAP: Record<string, string> = {
    Enter: '=',
    '=': '=',
    '+': '+',
    '-': '-',
    '*': '*',
    '/': '/',
    Backspace: '←',
    Escape: 'C',
    Delete: 'CE',
    '.': '.',
};

const S_Calculator: FC<CalculatorProps> = ({ value, defaultValue = '0', onChange, onSubmit, disabled, className }) => {
    const isControlled = value !== undefined;
    const [internalValue, setInternalValue] = useState(defaultValue);

    const [prev, setPrev] = useState<string | null>(null);
    const [operator, setOperator] = useState<Operator | null>(null);

    const currentValue = isControlled ? value! : internalValue;

    const updateValue = useCallback(
        (next: string) => {
            if (!isControlled) setInternalValue(next);
            onChange?.(next);
        },
        [isControlled, onChange]
    );

    const formattedValue = useMemo(() => {
        const num = Number(currentValue);
        if (Number.isNaN(num)) return '0';
        return String(num);
    }, [currentValue]);

    const displayText = useMemo(() => {
        if (operator && prev !== null) {
            return `${prev} ${operator} ${currentValue === '0' ? '' : currentValue}`;
        }
        return formattedValue;
    }, [prev, operator, currentValue, formattedValue]);

    const calculate = (a: string, b: string, op: Operator): string => {
        const x = Number(a);
        const y = Number(b);

        if (Number.isNaN(x) || Number.isNaN(y)) return '0';

        switch (op) {
            case '+':
                return String(x + y);
            case '-':
                return String(x - y);
            case '*':
                return String(x * y);
            case '/':
                return y === 0 ? '0' : String(x / y);
            default:
                return '0';
        }
    };

    const handleKey = (key: string) => {
        if (disabled) return;

        if (!isNaN(Number(key))) {
            updateValue(currentValue === '0' ? key : currentValue + key);
            return;
        }

        switch (key) {
            case '.':
                if (!currentValue.includes('.')) {
                    updateValue(currentValue + '.');
                }
                break;

            case '+/-':
                updateValue(String(Number(currentValue) * -1));
                break;

            case '%':
                updateValue(String(Number(currentValue) / 100));
                break;

            case '1/x':
                updateValue(Number(currentValue) === 0 ? '0' : String(1 / Number(currentValue)));
                break;

            case 'C':
                updateValue('0');
                setPrev(null);
                setOperator(null);
                break;

            case 'CE':
                updateValue('0');
                break;

            case '←':
                updateValue(currentValue.length <= 1 ? '0' : currentValue.slice(0, -1));
                break;

            case '=':
                if (prev && operator) {
                    const result = calculate(prev, currentValue, operator);
                    updateValue(result);
                    setPrev(null);
                    setOperator(null);
                }
                break;

            case 'OK':
                onSubmit?.(currentValue);
                break;

            default:
                setPrev(currentValue);
                setOperator(key as Operator);
                updateValue('0');
        }
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const inputValue = e.target.value.replace(/[^0-9.]/g, '');
        updateValue(inputValue || '0');
    };

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (disabled) return;

            if (!isNaN(Number(e.key))) {
                handleKey(e.key);
                return;
            }

            if (KEYBOARD_MAP[e.key]) {
                e.preventDefault();
                handleKey(KEYBOARD_MAP[e.key]);
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [handleKey, disabled]);

    return (
        <div className={cls(styles.root, className)}>
            <S_Input
                type="text"
                value={displayText}
                onChange={handleInputChange}
                disabled={disabled}
                placeholder="0"
                readOnly={false}
            />

            <div className={styles.keypad}>
                {KEYS.flat().map((key) => {
                    const isAction = ['+', '-', '*', '/', '=', '+/-', '%', '1/x', '←', 'C', 'CE', 'OK'].includes(key);

                    return (
                        <S_Button
                            key={key}
                            size="28"
                            variant="outlined"
                            color={isAction ? 'red' : 'secondary'}
                            disabled={disabled}
                            data-type={isAction ? 'action' : 'number'}
                            className={styles.key}
                            onClick={() => handleKey(key)}
                        >
                            {key}
                        </S_Button>
                    );
                })}
            </div>
        </div>
    );
};

export default S_Calculator;
