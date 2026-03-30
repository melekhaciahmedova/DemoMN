import React from 'react';

import { CopyIcon } from '@/shared/icons';

import Catalog from '@/ui/catalog';

import S_Checkbox from '../checkbox';
import styles from './style.module.css';

export interface StatusOption {
    id: string;
    label: string;
}

interface StatusPanelProps {
    type: 'document' | 'journal';

    statusValue: StatusOption[];
    priorityValue: StatusOption[];
    filterValue?: StatusOption[];
    labelChecked?: boolean;

    statusOptions: StatusOption[];
    priorityOptions: StatusOption[];
    filterOptions?: StatusOption[];

    onStatusChange: (value: StatusOption | StatusOption[] | null) => void;
    onPriorityChange: (value: StatusOption | StatusOption[] | null) => void;
    onFilterChange?: (value: StatusOption | StatusOption[] | null) => void;
    onLabelChange?: (checked: boolean) => void;

    disabled?: boolean;
}

const StatusPanel: React.FC<StatusPanelProps> = (props) => {
    const {
        type,

        statusValue,
        priorityValue,
        filterValue = [],
        labelChecked = false,

        statusOptions,
        priorityOptions,
        filterOptions = [],

        onStatusChange,
        onPriorityChange,
        onFilterChange,
        onLabelChange,

        disabled = false,
    } = props;

    const renderDocument = () => (
        <div className={styles.wrapper}>
            <div className={styles.field}>
                <span className={styles.label}>Status</span>
                <Catalog<StatusOption>
                    items={statusOptions}
                    value={statusValue}
                    getLabel={(i) => i.label}
                    getRowId={(i) => i.id}
                    onChange={onStatusChange}
                    enableModal={false}
                    clearable
                    selectProps={{
                        disabled,
                        placeholder: 'Təsdiqlənməyib',
                    }}
                    icons={[
                        {
                            node: <CopyIcon />,
                            position: 'right',
                            style: 'outline',
                        },
                    ]}
                />
            </div>

            <div className={styles.field}>
                <span className={styles.label}>Üstünlük</span>
                <Catalog<StatusOption>
                    items={priorityOptions}
                    value={priorityValue}
                    getLabel={(i) => i.label}
                    getRowId={(i) => i.id}
                    onChange={onPriorityChange}
                    enableModal={false}
                    clearable
                    selectProps={{
                        disabled,
                        placeholder: 'Çox üstün',
                    }}
                    icons={[
                        {
                            node: <CopyIcon />,
                            position: 'right',
                            style: 'outline',
                        },
                    ]}
                />
            </div>

            <div className={styles.checkbox}>
                <S_Checkbox
                    checked={labelChecked}
                    disabled={disabled}
                    onCheckedChange={(e) => onLabelChange?.(Boolean(e.checked))}
                    label="Label"
                />
            </div>
        </div>
    );

    const renderJournal = () => (
        <div className={styles.wrapper}>
            <div className={styles.field}>
                <S_Checkbox
                    checked={labelChecked}
                    disabled={disabled}
                    onCheckedChange={(e) => onLabelChange?.(Boolean(e.checked))}
                    label="Label"
                />
            </div>

            <div className={styles.field}>
                <Catalog<StatusOption>
                    items={filterOptions}
                    value={filterValue}
                    getLabel={(i) => i.label}
                    getRowId={(i) => i.id}
                    onChange={onFilterChange}
                    enableModal={false}
                    clearable
                    selectProps={{
                        disabled,
                        placeholder: 'Filter',
                    }}
                />
            </div>
        </div>
    );

    return type === 'document' ? renderDocument() : renderJournal();
};

export default StatusPanel;
