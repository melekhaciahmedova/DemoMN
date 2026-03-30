import React, { forwardRef, useMemo } from 'react';

import NumberBox, { I_NumberBoxProps } from '../numberbox';

export type CurrencyType = 'AZN' | 'USD' | 'EUR' | 'TRY' | 'RUB';

export interface I_MoneyBoxProps extends I_NumberBoxProps {
    showCurrency?: boolean;
    currency?: CurrencyType | string;
}

const S_MoneyBox = forwardRef<HTMLInputElement, I_MoneyBoxProps>((props, ref) => {
    const { showCurrency = false, currency = 'AZN', showCalculator = false, ...numberBoxProps } = props;

    const currencySymbols: Record<string, string> = {
        AZN: '₼',
        USD: '$',
        EUR: '€',
        TRY: '₺',
        RUB: '₽',
    };

    const displaySymbol = currencySymbols[currency] || currency;

    const moneyIcons = useMemo(() => {
        const currentIcons = numberBoxProps.icons || [];

        if (showCurrency) {
            return [
                ...currentIcons,
                {
                    node: <span style={{ fontWeight: 500, fontSize: '14px' }}>{displaySymbol}</span>,
                    position: 'right' as const,
                    style: 'outline' as const,
                },
            ];
        }
        return currentIcons;
    }, [showCurrency, displaySymbol, numberBoxProps.icons]);

    return <NumberBox {...numberBoxProps} ref={ref} showCalculator={showCalculator} icons={moneyIcons} />;
});

S_MoneyBox.displayName = 'S_MoneyBox';

export default S_MoneyBox;
