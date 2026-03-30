import React, { forwardRef } from 'react';
import CustomProvider from 'rsuite/CustomProvider';
import DateRangePicker, { DateRangePickerProps } from 'rsuite/DateRangePicker';
import 'rsuite/DateRangePicker/styles/index.css';

import DateTimeWrapper from './DateTimeWrapper';
import DateIcon from './icon';
import formatPickerLang from './locales/az_AZ';
import styles from './style.module.css';

type CustomDateRangePickerProps = Omit<DateRangePickerProps, 'as'> & {
    error?: string | false;
    label?: string;
    labelPosition?: 'top' | 'left';
    showTime?: boolean;
    customSize?: 24 | 28 | 32 | 36 | 44;
    col?: string | number;
    row?: string | number;
    inputColSpan: number;
    labelColSpan: number;
    labelGap: number;
    listeners: any;
    attributes: any;
    rowSpan: number;
    colSpan: number;
    hasLabel: boolean;
};

const S_DateRangeDatePicker = forwardRef<HTMLDivElement, CustomDateRangePickerProps>(
    (
        {
            error,
            label,
            labelPosition = 'top',
            style,
            showTime,
            col,
            row,
            colSpan,
            inputColSpan,
            labelColSpan,
            labelGap,
            attributes,
            listeners,
            rowSpan,
            customSize = 32,
            hasLabel,
            ...rest
        },
        ref
    ) => {
        const toDateRange = (v: any): [Date, Date] | null => {
            if (!v) return null;

            if (Array.isArray(v) && v.length === 2) {
                const start = new Date(v[0]);
                const end = new Date(v[1]);

                if (!isNaN(start.getTime()) && !isNaN(end.getTime())) {
                    return [start, end];
                }
            }

            return null;
        };

        const parsedValue = toDateRange(rest.value);

        return (
            <DateTimeWrapper
                error={error}
                label={label}
                labelPosition={labelPosition}
                customSize={customSize}
                col={col}
                ref={ref}
                row={row}
                rowSpan={rowSpan}
                hasLabel={hasLabel}
                colSpan={colSpan}
                inputColSpan={inputColSpan}
                labelColSpan={labelColSpan}
                labelGap={labelGap}
                {...attributes}
                {...listeners}
            >
                <CustomProvider locale={formatPickerLang()}>
                    <DateRangePicker
                        {...rest}
                        format="dd-MM-yyyy"
                        caretAs={DateIcon}
                        menuClassName={styles.customMenu}
                        value={parsedValue}
                        style={{ width: '100%', ...style }}
                    />
                </CustomProvider>
            </DateTimeWrapper>
        );
    }
);

export default S_DateRangeDatePicker;
