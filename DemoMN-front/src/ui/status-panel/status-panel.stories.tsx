import React, { useEffect, useState } from 'react';

import { Meta, StoryObj } from '@storybook/react';

import StatusPanel, { StatusOption } from './index';

const meta: Meta<typeof StatusPanel> = {
    title: 'UI/StatusPanel',
    component: StatusPanel,
    tags: ['autodocs'],
    argTypes: {
        type: {
            description:
                'Panelin render davranışını müəyyən edir. ' +
                '`document` olduqda Status + Üstünlük + Label göstərilir, ' +
                '`journal` olduqda Label + Filter göstərilir.',
            control: 'radio',
            options: ['document', 'journal'],
            defaultValue: 'document',
        },

        statusValue: {
            description: 'Status seçimi üçün cari seçilmiş dəyərlər. Controlled state-dir.',
            control: false,
            defaultValue: [],
        },

        priorityValue: {
            description: 'Üstünlük (priority) seçimi üçün cari seçilmiş dəyərlər.',
            control: false,
            defaultValue: [],
        },

        filterValue: {
            description: '`journal` tipində Filter üçün seçilmiş dəyərlər.',
            control: false,
            defaultValue: [],
        },

        labelChecked: {
            description: 'Label checkbox-un seçili (checked) olub-olmaması.',
            control: 'boolean',
            defaultValue: false,
        },

        statusOptions: {
            description: 'Status üçün mövcud seçimlərin siyahısı.',
            control: false,
        },

        priorityOptions: {
            description: 'Üstünlük (priority) üçün mövcud seçimlərin siyahısı.',
            control: false,
        },

        filterOptions: {
            description: '`journal` tipində Filter üçün mövcud seçimlərin siyahısı.',
            control: false,
        },

        onStatusChange: {
            description: 'Status dəyişdikdə çağırılır və yeni seçimi qaytarır.',
            action: 'status changed',
        },

        onPriorityChange: {
            description: 'Üstünlük dəyişdikdə çağırılır.',
            action: 'priority changed',
        },

        onFilterChange: {
            description: '`journal` tipində Filter dəyişdikdə çağırılır.',
            action: 'filter changed',
        },

        onLabelChange: {
            description: 'Label checkbox dəyişdikdə çağırılır və boolean dəyər qaytarır.',
            action: 'label changed',
        },

        disabled: {
            description: 'Panel daxilindəki bütün input və checkbox-ları deaktiv edir.',
            control: 'boolean',
            defaultValue: false,
        },
    },
};

export default meta;
type Story = StoryObj<typeof StatusPanel>;

const STATUS_OPTIONS: StatusOption[] = [
    { id: 'pending', label: 'Təsdiqlənməyib' },
    { id: 'approved', label: 'Təsdiqlənib' },
    { id: 'rejected', label: 'İmtina edilib' },
];

const PRIORITY_OPTIONS: StatusOption[] = [
    { id: 'high', label: 'Çox üstün' },
    { id: 'medium', label: 'Orta' },
    { id: 'low', label: 'Aşağı' },
];

const FILTER_OPTIONS: StatusOption[] = [
    { id: 'today', label: 'Bu gün' },
    { id: 'week', label: 'Bu həftə' },
    { id: 'month', label: 'Bu ay' },
];

const ControlledTemplate = (args: any) => {
    const [statusValue, setStatusValue] = useState<StatusOption[]>([]);
    const [priorityValue, setPriorityValue] = useState<StatusOption[]>([]);
    const [filterValue, setFilterValue] = useState<StatusOption[]>([]);
    const [labelChecked, setLabelChecked] = useState<boolean>(args.labelChecked ?? false);

    useEffect(() => {
        setLabelChecked(args.labelChecked ?? false);
    }, [args.labelChecked]);

    useEffect(() => {
        setStatusValue([]);
        setPriorityValue([]);
        setFilterValue([]);
    }, [args.type]);

    return (
        <StatusPanel
            {...args}
            type={args.type}
            statusValue={statusValue}
            priorityValue={priorityValue}
            filterValue={filterValue}
            labelChecked={labelChecked}
            statusOptions={STATUS_OPTIONS}
            priorityOptions={PRIORITY_OPTIONS}
            filterOptions={FILTER_OPTIONS}
            onStatusChange={(val) => setStatusValue(Array.isArray(val) ? val : val ? [val] : [])}
            onPriorityChange={(val) => setPriorityValue(Array.isArray(val) ? val : val ? [val] : [])}
            onFilterChange={(val) => setFilterValue(Array.isArray(val) ? val : val ? [val] : [])}
            onLabelChange={(checked) => {
                setLabelChecked(checked);
                args.onLabelChange?.(checked);
            }}
        />
    );
};

export const Playground: Story = {
    render: (args) => <ControlledTemplate {...args} />,
    args: {
        type: 'document',
        labelChecked: false,
        disabled: false,
    },
};
