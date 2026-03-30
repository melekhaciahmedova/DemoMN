import React, { forwardRef, useMemo } from 'react';
import CustomProvider from 'rsuite/CustomProvider';
import TimePicker, { TimePickerProps } from 'rsuite/TimePicker';
import 'rsuite/TimePicker/styles/index.css';

import DateTimeWrapper from '../datepicker/DateTimeWrapper';
import formatPickerLang from '../datepicker/locales/az_AZ';

type CustomTimePickerProps = Omit<TimePickerProps, 'as' | 'value' | 'onChange'> & {
    error?: string | false;
    label?: string;
    labelPosition?: 'top' | 'left';
    value?: string | null;
    onChange?: (value: string) => void;
    placement?: 'bottomStart' | 'bottomEnd' | 'topStart' | 'topEnd' | 'leftStart' | 'rightStart' | 'auto';
    customSize?: 24 | 28 | 32 | 36 | 44;

    col?: string | number;
    row?: string | number;
    inputColSpan: number;
    labelColSpan: number;
    labelGap: number;
    colSpan: number;
    rowSpan: number;
    listeners: any;
    attributes: any;
    hasLabel: boolean;
};

const S_TimePicker = forwardRef<HTMLDivElement, CustomTimePickerProps>(
    (
        {
            error,
            label,
            labelPosition = 'top',
            style,
            value,
            onChange,
            placement = 'bottomStart',
            customSize = 32,
            col,
            colSpan,
            row,
            inputColSpan,
            labelColSpan,
            labelGap,
            rowSpan,
            attributes,
            listeners,
            hasLabel,
            ...rest
        },
        ref
    ) => {
        const parsedValue =
            typeof value === 'string' && value
                ? (() => {
                      const [h, m] = value.split(':');
                      const d = new Date();
                      d.setHours(Number(h) || 0);
                      d.setMinutes(Number(m) || 0);
                      d.setSeconds(0);
                      d.setMilliseconds(0);
                      return d;
                  })()
                : null;

        return (
            <DateTimeWrapper
                error={error}
                label={label}
                labelPosition={labelPosition}
                customSize={customSize}
                col={col}
                ref={ref}
                row={row}
                hasLabel={hasLabel}
                colSpan={colSpan}
                rowSpan={rowSpan}
                inputColSpan={inputColSpan}
                labelColSpan={labelColSpan}
                labelGap={labelGap}
                {...attributes}
                {...listeners}
            >
                <CustomProvider locale={formatPickerLang()}>
                    <TimePicker
                        {...rest}
                        value={parsedValue}
                        format="HH:mm"
                        placement={placement}
                        style={{ width: '100%', position: 'relative' }}
                        onChange={(time) => {
                            if (!time) {
                                onChange?.('');
                                return;
                            }
                            const hours = String(time.getHours()).padStart(2, '0');
                            const minutes = String(time.getMinutes()).padStart(2, '0');
                            onChange?.(`${hours}:${minutes}`);
                        }}
                    />
                </CustomProvider>
            </DateTimeWrapper>
        );
    }
);

export default S_TimePicker;
