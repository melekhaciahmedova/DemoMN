import React from 'react';

import {
    AttachmenIcon,
    CheckIcon2,
    CopyFile,
    CopyIcon,
    CreateFromIcon,
    DtktIcon,
    EditIcon,
    FileSharingIcon,
    FloppyDiskIcon,
    FolderReportIcon,
    MoreVerticalIcon,
    PlusIcon,
    PrinterIcon,
    SensorIcon,
    TimeIcon,
    TimeQuarterIconn,
} from '@/shared/icons';

import S_Button, { IButtonColor, IButtonVariant } from '../button';
import { FilterIcon, FilterIconn, RefreshIcon } from '../table/icons';
import styles from './style.module.css';

type ActionButtonKey =
    | 'write'
    | 'writeAndClose'
    | 'saveAndClose'
    | 'save'
    | 'time'
    | 'copyFile'
    | 'confirm'
    | 'confirmAndClose'
    | 'create'
    | 'createFrom'
    | 'print'
    | 'reports'
    | 'refresh'
    | 'interval'
    | 'files'
    | 'relatedFiles'
    | 'dktt'
    | 'history'
    | 'copy'
    | 'filter'
    | 'config';
type ActionRowType = 'query' | 'document' | 'journal';

interface ActionRowProps {
    type: ActionRowType;

    write?: boolean;
    writeAndClose?: boolean;
    confirm?: boolean;
    confirmAndClose?: boolean;
    create?: boolean;
    createFrom?: boolean;
    print?: boolean;
    reports?: boolean;
    refresh?: boolean;
    interval?: boolean;
    files?: boolean;
    relatedFiles?: boolean;
    dktt?: boolean;
    copy?: boolean;
    history?: boolean;
    filter?: boolean;
    config?: boolean;
    saveAndClose?: boolean;
    save?: boolean;
    time?: boolean;
    copyFile?: boolean;

    onWrite?: () => void;
    onWriteAndClose?: () => void;
    onConfirm?: () => void;
    onConfirmAndClose?: () => void;
    onCreate?: () => void;
    onCreateFrom?: () => void;
    onPrint?: () => void;
    onReports?: () => void;
    onRefresh?: () => void;
    onInterval?: () => void;
    onFiles?: () => void;
    onRelatedFiles?: () => void;
    onDktt?: () => void;
    onHistory?: () => void;
    onCopy?: () => void;
    onFilter?: () => void;
    onConfig?: () => void;
}

interface ActionPanelProps {
    rows: ActionRowProps[];
}

type ButtonConfig = {
    icon?: JSX.Element;
    title?: string;
    variant?: IButtonVariant;
    color?: IButtonColor;
    handler: keyof ActionRowProps;
};

const BUTTONS: Record<ActionButtonKey, ButtonConfig> = {
    write: {
        icon: <FloppyDiskIcon width={16} height={16} />,
        title: 'Yaz',
        variant: 'inverse',
        color: 'primary',
        handler: 'onWrite',
    },
    writeAndClose: {
        title: 'Yaz və bağla',
        variant: 'primary',
        color: 'primary',
        handler: 'onWriteAndClose',
    },
    confirm: {
        icon: <CheckIcon2 width={16} height={16} />,
        title: 'Təsdiq et',
        variant: 'inverse',
        color: 'primary',
        handler: 'onConfirm',
    },
    saveAndClose: {
        title: 'Yadda saxla və bağla',
        variant: 'primary',
        color: 'primary',
        handler: 'onWriteAndClose',
    },
    copyFile: {
        icon: <CopyFile width={16} height={16} />,
        variant: 'primary',
        color: 'secondary',
        handler: 'onCopy',
    },
    save: {
        title: 'Yadda saxla',
        variant: 'inverse',
        color: 'primary',
        handler: 'onWriteAndClose',
    },
    confirmAndClose: {
        icon: <CheckIcon2 width={16} height={16} />,
        title: 'Təsdiq et və bağla',
        variant: 'primary',
        color: 'primary',
        handler: 'onConfirmAndClose',
    },
    create: {
        icon: <PlusIcon width={16} height={16} />,
        title: 'Yarat',
        variant: 'primary',
        color: 'primary',
        handler: 'onCreate',
    },
    createFrom: {
        icon: <CreateFromIcon width={16} height={16} />,
        title: 'Əsasında yarat',
        variant: 'primary',
        color: 'secondary',
        handler: 'onCreateFrom',
    },
    print: {
        icon: <PrinterIcon width={16} height={16} />,
        title: 'Çap',
        variant: 'primary',
        color: 'secondary',
        handler: 'onPrint',
    },
    copy: {
        icon: <CopyIcon width={16} height={16} />,
        variant: 'primary',
        color: 'secondary',
        handler: 'onCopy',
    },
    reports: {
        icon: <FolderReportIcon width={16} height={16} />,
        title: 'Hesabatlar',
        variant: 'primary',
        color: 'secondary',
        handler: 'onReports',
    },
    refresh: {
        icon: <RefreshIcon width={16} height={16} />,
        variant: 'primary',
        color: 'secondary',
        handler: 'onRefresh',
    },
    interval: {
        icon: <SensorIcon width={16} height={16} />,
        variant: 'primary',
        color: 'secondary',
        handler: 'onInterval',
    },
    files: {
        icon: <AttachmenIcon width={16} height={16} />,
        variant: 'primary',
        color: 'secondary',
        handler: 'onFiles',
    },
    relatedFiles: {
        icon: <FileSharingIcon width={16} height={16} />,
        variant: 'primary',
        color: 'secondary',
        handler: 'onRelatedFiles',
    },
    dktt: {
        icon: <DtktIcon width={16} height={16} />,
        variant: 'primary',
        color: 'secondary',
        handler: 'onDktt',
    },
    history: {
        icon: <TimeIcon width={16} height={16} />,
        variant: 'primary',
        color: 'secondary',
        handler: 'onHistory',
    },
    filter: {
        icon: <FilterIcon width={16} height={16} />,
        // title: 'Filter',
        variant: 'primary',
        color: 'secondary',
        handler: 'onFilter',
    },
    time: {
        icon: <TimeQuarterIconn width={16} height={16} />,
        variant: 'primary',
        color: 'secondary',
        handler: 'onHistory',
    },

    config: {
        icon: <FilterIconn width={16} height={16} />,
        // title: 'Config',
        variant: 'primary',
        color: 'secondary',
        handler: 'onConfig',
    },
};

const ActionRow: React.FC<ActionRowProps> = (props) => {
    const { type, ...flags } = props;

    const enabledButtons = (Object.keys(flags) as ActionButtonKey[]).filter(
        (key) => flags[key] === true && key in BUTTONS
    );

    if (!enabledButtons.length) return null;

    return (
        <div className={styles.row}>
            <div className={styles.buttons}>
                {enabledButtons.map((key) => {
                    const cfg = BUTTONS[key];
                    const onClick = props[cfg.handler];

                    return (
                        <S_Button
                            key={key}
                            size="28"
                            variant={cfg.variant}
                            color={cfg.color}
                            // @ts-expect-error
                            onClick={onClick}
                        >
                            {cfg.icon && <span className={styles.icon}>{cfg.icon}</span>}
                            {cfg.title && <span className={styles.label}>{cfg.title}</span>}
                        </S_Button>
                    );
                })}
            </div>
        </div>
    );
};

const ActionPanel: React.FC<ActionPanelProps> = ({ rows }) => {
    return (
        <div className={styles.panel}>
            {rows.map((row, i) => (
                <ActionRow key={i} {...row} />
            ))}
        </div>
    );
};

export default ActionPanel;
