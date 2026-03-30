import { v4 as uuidv4 } from 'uuid';

import type { TableColumn, TableConfig, TableErrors, TableExportPayload, TableRow } from './types';

export const generateId = (): string => uuidv4();
export const createEmptyRow = (columns: TableColumn[]): TableRow => {
    const row: TableRow = { _id: generateId() };
    columns.forEach((col) => {
        row[col.id] = col.type === 'CheckBox' ? false : '';
    });
    return row;
};

export const validateCell = (col: TableColumn, value: string | boolean | null | undefined): string | null => {
    if (col.required && (value === '' || value === null || value === undefined || value === false)) {
        return 'Bu sahə məcburidir';
    }

    if (col.type !== 'CheckBox' && col.type !== 'Date') {
        const str = String(value ?? '');
        if (col.minLength !== '' && str.length < Number(col.minLength))
            return `Minimum ${col.minLength} simvol tələb olunur`;
        if (col.maxLength !== '' && str.length > Number(col.maxLength))
            return `Maksimum ${col.maxLength} simvol ola bilər`;
        if (col.pattern && value && !new RegExp(col.pattern).test(str)) return 'Format uyğun deyil';
    }

    return null;
};

export const validateAllRows = (rows: TableRow[], columns: TableColumn[]): TableErrors => {
    const errors: TableErrors = {};
    rows.forEach((row) => {
        const rowErrors: Record<string, string> = {};
        columns.forEach((col) => {
            const err = validateCell(col, row[col.id]);
            if (err) rowErrors[col.id] = err;
        });
        if (Object.keys(rowErrors).length > 0) {
            errors[row._id] = rowErrors;
        }
    });
    return errors;
};

export const hasDuplicateRows = (rows: TableRow[], columns: TableColumn[]): boolean => {
    const seen = new Set<string>();
    for (const row of rows) {
        const key = JSON.stringify(columns.map((c) => row[c.id]));
        if (seen.has(key)) return true;
        seen.add(key);
    }
    return false;
};

export const buildExportPayload = (
    config: TableConfig,
    columns: TableColumn[],
    rows: TableRow[]
): TableExportPayload => ({
    component: 'TableComponent',
    config: {
        title: config.title,
        showTitle: config.showTitle,
        titleRequired: config.titleRequired,
        titleStyle: config.titleStyle,
        minRows: config.minRows,
        maxRows: config.maxRows,
        fixedRows: config.fixedRows,
        maxHeight: config.maxHeight,
        rowDuplicationRestriction: config.rowDuplicationRestriction,
        headerStyle: config.headerStyle,
        bodyStyle: config.bodyStyle,
    },
    columns: columns.map(({ id, title, type, gridWidth, required, minLength, maxLength, pattern }) => ({
        id,
        title,
        type,
        gridWidth,
        validation: { required, minLength, maxLength, pattern },
    })),
    rows: rows.map(({ _id, ...rest }) => rest),
});
