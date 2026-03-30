import type { InputType, SelectOption, TableColumn, TableConfig } from './types';

export const INPUT_TYPES: InputType[] = ['TextBox', 'NumberBox', 'CheckBox', 'Date', 'Select', 'Catalog'];

export const DEFAULT_COLUMNS: TableColumn[] = [
    {
        id: 'col1',
        title: 'Sütun 1',
        type: 'TextBox',
        gridWidth: 1,
        required: false,
        minLength: '',
        maxLength: '',
        pattern: '',
    },
];

export const DEFAULT_CONFIG: TableConfig = {
    title: '',
    showTitle: true,
    titleRequired: false,
    titleStyle: {
        color: '#333333',
        fontSize: '13px',
        fontWeight: '600',
    },
    minRows: 1,
    maxRows: 0,
    fixedRows: 0,
    maxHeight: 340,
    rowDuplicationRestriction: false,
    headerStyle: {
        backgroundColor: '#f3f3f3',
        color: '#333333',
        textAlign: 'left',
        fontWeight: '600',
        border: true,
        textWrap: false,
    },
    bodyStyle: {
        backgroundColor: '#ffffff',
        color: '#333333',
        textAlign: 'left',
        fontWeight: '400',
        border: true,
        textWrap: false,
    },
};

export const DEFAULT_SELECT_OPTIONS: SelectOption[] = [
    { value: '', label: 'Seçin...' },
    { value: 'Yeni', label: 'Yeni' },
    { value: 'Təsdiqlənib', label: 'Təsdiqlənib' },
    { value: 'Ləğv edilib', label: 'Ləğv edilib' },
];

export const COL_UNIT_PX = 70;

export const MIN_GRID_SPAN = 2;

export const MAX_GRID_SPAN = 12;

export const DEFAULT_GRID_COL_PX = 80;

export const DEFAULT_GRID_SPAN = 12;
