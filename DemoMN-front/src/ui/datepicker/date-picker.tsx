import React, { forwardRef } from 'react';
import CustomProvider from 'rsuite/CustomProvider';
import DatePicker, { DatePickerProps } from 'rsuite/DatePicker';
import 'rsuite/DatePicker/styles/index.css';

import dayjs from 'dayjs';

import DateTimeWrapper from './DateTimeWrapper';
import DateIcon from './icon';
import formatPickerLang from './locales/az_AZ';

type CustomDatePickerProps = Omit<DatePickerProps, 'as' | 'onChange'> & {
    error?: string | false;
    label?: string;
    labelPosition?: 'top' | 'left';
    showTime?: boolean;
    customSize?: 24 | 28 | 32 | 36 | 44;
    col?: string | number;
    row?: string | number;
    inputColSpan?: number;
    labelColSpan?: number;
    labelGap?: number;
    colSpan?: number;
    rowSpan?: number;
    listeners?: any;
    attributes?: any;
    hasLabel?: boolean;
    value?: any;
    onChange?: (val: string | null) => void;
};

const S_DatePicker = forwardRef<HTMLDivElement, CustomDatePickerProps>(
    (
        {
            error,
            label,
            labelPosition = 'top',
            style,
            showTime = false,
            customSize = 32,
            col,
            colSpan,
            row,
            inputColSpan,
            labelColSpan,
            labelGap = 0,
            rowSpan,
            value,
            hasLabel,
            attributes = {},
            listeners = {},
            onChange,
            ...rest
        },
        ref
    ) => {
        const toDate = (v: any): Date | null => {
            if (!v) return null;
            if (v instanceof Date) return v;

            const parsed = dayjs(v, ['DD-MM-YYYY', 'YYYY-MM-DD']);
            return parsed.isValid() ? parsed.toDate() : null;
        };

        const parsedValue = toDate(value);

        const handleChange = (date: Date | null) => {
            if (!onChange) return;
            if (!date) return onChange(null);

            const year = date.getFullYear();
            const month = String(date.getMonth() + 1).padStart(2, '0');
            const day = String(date.getDate()).padStart(2, '0');

            if (showTime) {
                const hours = String(date.getHours()).padStart(2, '0');
                const minutes = String(date.getMinutes()).padStart(2, '0');

                onChange(`${day}-${month}-${year} ${hours}:${minutes}`);
            } else {
                onChange(`${day}-${month}-${year}`);
            }
        };

        return (
            <DateTimeWrapper
                error={error}
                label={label}
                labelPosition={labelPosition}
                customSize={customSize}
                col={col}
                ref={ref}
                hasLabel={hasLabel}
                row={row}
                rowSpan={rowSpan}
                colSpan={colSpan}
                inputColSpan={inputColSpan}
                labelColSpan={labelColSpan}
                labelGap={labelGap}
                {...attributes}
                {...listeners}
            >
                <CustomProvider locale={formatPickerLang()}>
                    <DatePicker
                        {...rest}
                        format="dd-MM-yyyy"
                        value={parsedValue}
                        onChange={handleChange}
                        caretAs={DateIcon}
                        style={{ width: '100%', position: 'relative', ...style }}
                    />
                </CustomProvider>
            </DateTimeWrapper>
        );
    }
);

export default S_DatePicker;
