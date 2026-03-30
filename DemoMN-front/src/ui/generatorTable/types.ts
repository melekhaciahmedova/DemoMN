export type InputType = 'TextBox' | 'NumberBox' | 'CheckBox' | 'Date' | 'Select' | 'Catalog';

export type TextAlign = 'left' | 'center' | 'right';
export type FontWeight = '400' | '500' | '600' | '700';
export interface TableColumn {
    id: string;
    title: string;
    type: InputType;
    gridWidth: number;
    widthPx?: number;
    required: boolean;
    minLength: number | '';
    maxLength: number | '';
    pattern: string;
    canFilter: boolean;
    canSort: boolean;
    columns: any;
    label: string;
}

export type ColumnTemplate = {
    type: string;
    label: string;
};

export type RowCell = {
    value: any;
};

export interface CellStyleConfig {
    backgroundColor: string;
    color: string;
    textAlign: TextAlign;
    fontWeight: FontWeight;
    border: boolean;
    textWrap: boolean;
}
export interface TitleStyleConfig {
    color: string;
    fontSize: string;
    fontWeight: FontWeight;
}

export interface TableConfig {
    title: string;
    showTitle: boolean;
    titleRequired: boolean;
    titleStyle: TitleStyleConfig;
    minRows: number;
    maxRows: number;
    fixedRows: number;
    maxHeight: number;
    rowDuplicationRestriction: boolean;
    headerStyle: CellStyleConfig;
    bodyStyle: CellStyleConfig;
}

export interface TableRow {
    id: string;
    [colId: string]: RowCell | string;
}

export type RowErrors = Record<string, string>;
export type TableErrors = Record<string, RowErrors>;

export interface DragState {
    from: string;
    over: string | null;
}
export interface SelectOption {
    value: string;
    label: string;
}
export interface ColumnExport {
    id: string;
    title: string;
    type: InputType;
    gridWidth: number;
    validation: {
        required: boolean;
        minLength: number | '';
        maxLength: number | '';
        pattern: string;
    };
}

export interface TableExportPayload {
    component: 'TableComponent';
    config: TableConfig;
    columns: ColumnExport[];
    rows: Record<string, string | boolean>[];
}

export interface TableGridProps {
    gridSpan?: number;
    gridColPx?: number;
    onGridSpanChange?: (span: number) => void;
}

export interface TableComponentProps extends TableGridProps {
    initialColumns?: TableColumn[];
    initialConfig?: TableConfig;
    initialRows?: any;
    isGenerator?: boolean;
    tableId?: string;
    enableInternalResize?: boolean;
    cellContents?: CellContents;
    onCellDrop?: (colId: string, component: DroppedComponent) => void;
    onCellClear?: (colId: string) => void;
    onChange?: (val: any) => void;
    onSort?: (columnId: string, direction: 'asc' | 'desc' | null) => void;
    onFilter?: (columnId: string, value: string) => void;
    navigation?: any;
    tabId?: any;
}

export interface ColumnEditorModalProps {
    column: TableColumn;
    onSave: (col: TableColumn) => void;
    onClose: () => void;
}

export interface TableSettingsModalProps {
    config: TableConfig;
    onSave: (config: TableConfig) => void;
    onClose: () => void;
}

export interface TableHeaderProps {
    columns: TableColumn[];
    config: TableConfig;
    isGenerator: boolean;
    dragState: DragState | null;
    onDragStart: (colId: string) => void;
    onDragOver: (colId: string) => void;
    onDrop: (colId: string) => void;
    onDragEnd: () => void;
    onColWidthChange: (colId: string, widthPx: number) => void;
    onColTitleChange?: (colId: string, title: string) => void;
    onSort?: (colId: string, direction: 'asc' | 'desc' | null) => void;
    onFilter?: (colId: string, value: string) => void;
}

export interface DroppedComponent {
    type: string;
    label: string;
}

export interface CellComponent {
    type: string;
    label: string;
}

export type CellContents = Record<string, CellComponent | null>;

export interface TableBodyProps {
    tableId?: string;
    columns: TableColumn[];
    config: TableConfig;
    cellContents: CellContents;
    onAddRow?: () => void;
    rows: any;
    deleteRow?: (rowId: string) => void;
    updateCellValue: any;
}

export interface TableFooterProps {
    isGenerator: boolean;
    onAddColumn: () => void;
    onAddRow: () => void;
    columns: TableColumn[];
}

export interface ValidationBannersProps {
    hasErrors: boolean;
    isDuplicate: boolean;
    rows: TableRow[];
    config: TableConfig;
}

export interface UseTableStateOptions {
    initialColumns?: TableColumn[];
    initialConfig?: TableConfig;
    initialCellTemplates?: Record<string, ColumnTemplate>;
    initialRows?: TableRow[];
    navigation?: string;
    tabId?: string;
}
export interface UseTableResizeOptions {
    initialSpan: number;
    gridColPx: number;
    minSpan?: number;
    maxSpan?: number;
    onSpanChange?: (span: number) => void;
}
export interface UseTableResizeReturn {
    currentSpan: number;
    widthPx: number;
    isResizing: boolean;
    handleMouseDown: (e: React.MouseEvent) => void;
}
