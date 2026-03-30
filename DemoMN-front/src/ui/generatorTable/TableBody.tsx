import React, { useEffect, useRef, useState } from 'react';

import { departmentService } from '@/modules/departament/services/Department.service';

import { S_Catalog } from '..';
import S_Checkbox from '../checkbox';
import S_DatePicker from '../datepicker/date-picker';
import S_MoneyBox from '../moneybox';
import S_NumberBox from '../numberbox';
import S_Textbox from '../textbox';
import { IconClose } from './Icons';
import type { TableBodyProps } from './types';

const EditableCell: React.FC<{
    type?: string;
    label?: string;
    value?: any;
    onChange?: (val: any) => void;
    id: string;
    columns: any[];
}> = ({ type = 'label', label = '', value: initialValue, onChange, id, columns }) => {
    const [editing, setEditing] = useState(!initialValue || initialValue == '' || initialValue.value == '');

    const buildLabel = (item: any, label: string) => {
        if (!label) return '';

        return label.replace(/\{(.*?)\}/g, (_, key) => {
            const value = item[key.trim()];

            if (value === null || value === undefined) return '';

            // Əgər objectdirsə
            if (typeof value === 'object') {
                // əgər name varsa onu götür
                if (value.name) return value.name;

                // yoxdursa stringify et
                return JSON.stringify(value);
            }

            return String(value);
        });
    };

    const [value, setValue] = useState(() => {
        if ((initialValue && typeof initialValue === 'object' && initialValue.id) || initialValue.Id) {
            return {
                id: initialValue.id || initialValue.Id,
                label: buildLabel(initialValue, label),
            };
        }
        return initialValue ?? '';
    });

    const getDisplayValue = (val: any) => {
        if (val === null || val === undefined) return '';

        if (typeof val === 'object') {
            return val.label ?? val.name ?? '';
        }

        return String(val || label);
    };
    const handleBlur = () => {
        if (value === '') {
            setEditing(true);
        } else {
            setEditing(false);
            onChange?.(value);
        }
    };

    if (!editing) {
        return (
            <span
                style={{
                    fontSize: 13,
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    fontWeight: 500,
                    color: 'var(--content-secondary)',
                    cursor: 'text',
                }}
                onClick={() => setEditing(true)}
            >
                {getDisplayValue(value)}
            </span>
        );
    }

    switch ((type || '').toLowerCase()) {
        case 'textbox':
            return (
                <S_Textbox
                    value={value}
                    placeholder={label}
                    hasLabel={false}
                    inputColSpan={1}
                    onChange={(e) => {
                        setValue(e.target.value);
                        onChange?.(e.target.value);
                    }}
                    onBlur={handleBlur}
                />
            );
        case 'catalog':
            return (
                <S_Catalog
                    col={7}
                    row={3}
                    hasLabel
                    labelPosition="left"
                    labelColSpan={1}
                    inputColSpan={5}
                    rowSpan={1}
                    value={value ? [value] : []}
                    onChange={(val: any) => {
                        const item = Array.isArray(val) ? val[0] : val;

                        const newValue = {
                            id: item.id,
                            label: item.label ?? buildLabel(item, label),
                        };

                        setValue(newValue);
                        onChange?.(item.id);
                    }}
                    // showMoreColumns={catalogColumns}
                    getLabel={(item: any) => item.label}
                    getRowId={(item: any) => item.id}
                    remote={{
                        columns: columns,
                        payload: {
                            filters: [],
                            pageNumber: 1,
                            pageSize: 10,
                            sortBy: null,
                            desc: false,
                        },
                        fetcher: (payload, fieldList) => departmentService.getTable(id, payload, fieldList),
                        mapItems: (response) => {
                            const items = response?.data?.items ?? [];

                            return items.map((item: any) => ({
                                id: item.id || item.Id,
                                label: buildLabel(item, label),
                            }));
                        },
                        mapTotalCount: (res) => res?.data?.totalCount,
                        enabled: true,
                    }}
                />
            );
        case 'numberbox':
            return (
                <S_NumberBox
                    value={value}
                    numberType="decimal"
                    useGrouping={false}
                    hasLabel={false}
                    showCalculator={false}
                    inputColSpan={1}
                    onNumberChange={(val) => {
                        setValue(val);
                        onChange?.(val);
                    }}
                />
            );

        case 'moneybox':
            return (
                <S_MoneyBox
                    value={value}
                    numberType="decimal"
                    hasLabel={false}
                    useGrouping={false}
                    inputColSpan={1}
                    showCurrency={true}
                    showCalculator={false}
                    currency="AZN"
                    onNumberChange={(val) => {
                        setValue(val);
                        onChange?.(val);
                    }}
                />
            );
        case 'checkbox':
            return (
                <S_Checkbox
                    checked={!!value}
                    onCheckedChange={(details) => {
                        setValue(details.checked);
                        onChange?.(details.checked);
                    }}
                />
            );
        case 'date':
            return (
                <S_DatePicker
                    value={value}
                    label={label}
                    hasLabel={false}
                    inputColSpan={1}
                    onChange={(val) => {
                        setValue(val ?? '');
                        onChange?.(val);
                    }}
                />
            );
        default:
            return (
                <S_Textbox
                    value={value}
                    placeholder={label}
                    hasLabel={false}
                    inputColSpan={1}
                    onChange={(e) => {
                        setValue(e.target.value);
                        onChange?.(e.target.value);
                    }}
                />
            );
    }
};

export const TableBody: React.FC<TableBodyProps> = ({ columns, config, rows, updateCellValue, deleteRow }) => {
    const bs = config.bodyStyle;

    const tdBase: React.CSSProperties = {
        background: bs?.backgroundColor,
        color: bs?.color,
        textAlign: bs?.textAlign,
        fontWeight: bs?.fontWeight,
        whiteSpace: bs?.textWrap ? 'normal' : 'nowrap',
        padding: '6px 8px',
        verticalAlign: 'middle',
    };

    return (
        <tbody>
            {rows.map((row: any, rowIndex: number) => (
                <tr key={row.id} className="myTd">
                    <td className="colNo" style={{ ...tdBase, textAlign: 'center' }}>
                        {rowIndex + 1}
                    </td>
                    {columns.map((col, idx) => {
                        const cellData = typeof row[col.id] === 'object' ? row[col.id] : { value: row[col.id] };

                        console.log(rows, columns, 'renaaaa');

                        const type = cellData?.type || col?.type || 'label';
                        const label = cellData?.label || col?.title || '';
                        return (
                            <>
                                <td
                                    key={col.id}
                                    style={{
                                        ...tdBase,
                                        border: '1px solid var(--border-color)',
                                        borderRadius: 4,
                                        minHeight: 40,
                                        position: 'relative',
                                    }}
                                >
                                    <EditableCell
                                        type={type}
                                        label={type == 'Catalog' ? col.label : label}
                                        columns={col.columns}
                                        value={type == 'Catalog' ? cellData : cellData?.value}
                                        id={col.id}
                                        onChange={(val: any) => updateCellValue?.(row.id, col.id, val)}
                                    />
                                    {idx == columns.length - 1 && (
                                        <span
                                            style={{
                                                cursor: 'pointer',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                position: 'absolute',
                                                right: 20,
                                                top: 13,
                                            }}
                                            className="deleteRow"
                                            onClick={() => deleteRow?.(row.id)}
                                        >
                                            <IconClose />
                                        </span>
                                    )}
                                </td>
                            </>
                        );
                    })}
                </tr>
            ))}
        </tbody>
    );
};
