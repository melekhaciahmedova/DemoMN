import React, { forwardRef } from 'react';
import CustomProvider from 'rsuite/CustomProvider';
import DatePicker, { DatePickerProps } from 'rsuite/DatePicker';
import 'rsuite/DatePicker/styles/index.css';

import DateTimeWrapper from './DateTimeWrapper';
import DateIcon from './icon';
import formatPickerLang from './locales/az_AZ';

type CustomDatePickerProps = Omit<DatePickerProps, 'as'> & {
    error?: string | false;
    label?: string;
    labelPosition?: 'top' | 'left';
    customSize?: 24 | 28 | 32 | 36 | 44;
    col?: string | number;
    row?: string | number;
    inputColSpan: number;
    labelColSpan: number;
    labelGap: number;
    rowSpan: number;
    listeners: any;
    colSpan: number;
    attributes: any;
    hasLabel: boolean;
};

const S_DateTimePicker = forwardRef<HTMLDivElement, CustomDatePickerProps>(
    (
        {
            error,
            label,
            labelPosition = 'top',
            style,
            customSize = 32,
            col,
            row,
            inputColSpan,
            labelColSpan,
            colSpan,
            attributes,
            listeners,
            labelGap,
            rowSpan,
            hasLabel,
            ...rest
        },
        ref
    ) => {
        const parsedValue = typeof rest.value === 'string' ? new Date(rest.value) : rest.value;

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
                colSpan={colSpan}
                inputColSpan={inputColSpan}
                labelColSpan={labelColSpan}
                labelGap={labelGap}
                hasLabel={hasLabel}
                {...attributes}
                {...listeners}
            >
                <CustomProvider locale={formatPickerLang()}>
                    <DatePicker
                        {...rest}
                        format="dd-MM-yyyy HH:mm"
                        value={parsedValue}
                        caretAs={DateIcon}
                        style={{ width: '100%', position: 'relative', ...style }}
                    />
                </CustomProvider>
            </DateTimeWrapper>
        );
    }
);

export default S_DateTimePicker;
