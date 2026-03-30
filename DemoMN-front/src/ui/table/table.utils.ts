import { MRT_RowSelectionState } from 'material-react-table';

type RowSel = MRT_RowSelectionState;

export const idsToRowSel = (ids: string[]): RowSel =>
    ids.reduce((acc, id) => {
        acc[id] = true;
        return acc;
    }, {} as RowSel);

export const rowSelToIds = (sel: RowSel): string[] => Object.keys(sel).filter((k) => !!sel[k]);
export const getNestedValue = (obj: any, path: string): any => path.split('.').reduce((acc, key) => acc?.[key], obj);
