import React, { useState } from 'react';

import { MRT_RowData } from 'material-react-table';

import type { Meta, StoryObj } from '@storybook/react';

import { CopyIcon } from '../../shared/icons/index';
import { TableConfigProvider } from '../../ui/table/tableConfigContext';
import Catalog from './index';

interface User extends MRT_RowData {
    id: string;
    name: string;
    email: string;
    role: string;
    department: string;
    status: 'active' | 'inactive';
    createdAt: string;
}

interface Product extends MRT_RowData {
    id: string;
    name: string;
    category: string;
    price: number;
    stock: number;
    supplier: string;
}

const sampleUsers: User[] = [
    {
        id: '1',
        name: 'John Doe',
        email: 'john@example.com',
        role: 'Admin',
        department: 'IT',
        status: 'active',
        createdAt: '2024-01-15',
    },
    {
        id: '2',
        name: 'Jane Smith',
        email: 'jane@example.com',
        role: 'Manager',
        department: 'HR',
        status: 'active',
        createdAt: '2024-02-20',
    },
    {
        id: '3',
        name: 'Bob Johnson',
        email: 'bob@example.com',
        role: 'Developer',
        department: 'IT',
        status: 'inactive',
        createdAt: '2024-03-10',
    },
    {
        id: '4',
        name: 'Alice Brown',
        email: 'alice@example.com',
        role: 'Analyst',
        department: 'Finance',
        status: 'active',
        createdAt: '2024-01-05',
    },
    {
        id: '5',
        name: 'Charlie Wilson',
        email: 'charlie@example.com',
        role: 'Designer',
        department: 'Marketing',
        status: 'active',
        createdAt: '2024-02-28',
    },
    {
        id: '6',
        name: 'David Chen',
        email: 'david@example.com',
        role: 'Developer',
        department: 'IT',
        status: 'active',
        createdAt: '2024-03-15',
    },
    {
        id: '7',
        name: 'Emma Davis',
        email: 'emma@example.com',
        role: 'Manager',
        department: 'Sales',
        status: 'active',
        createdAt: '2024-01-20',
    },
    {
        id: '8',
        name: 'Frank Miller',
        email: 'frank@example.com',
        role: 'Analyst',
        department: 'Finance',
        status: 'inactive',
        createdAt: '2024-02-10',
    },
    {
        id: '9',
        name: 'Grace Lee',
        email: 'grace@example.com',
        role: 'Designer',
        department: 'Marketing',
        status: 'active',
        createdAt: '2024-03-05',
    },
    {
        id: '10',
        name: 'Henry Taylor',
        email: 'henry@example.com',
        role: 'Admin',
        department: 'IT',
        status: 'active',
        createdAt: '2024-01-30',
    },
    {
        id: '11',
        name: 'Ivy Garcia',
        email: 'ivy@example.com',
        role: 'Manager',
        department: 'HR',
        status: 'active',
        createdAt: '2024-02-25',
    },
    {
        id: '12',
        name: 'Jack Thompson',
        email: 'jack@example.com',
        role: 'Developer',
        department: 'IT',
        status: 'inactive',
        createdAt: '2024-03-12',
    },
    {
        id: '13',
        name: 'Kate Martinez',
        email: 'kate@example.com',
        role: 'Analyst',
        department: 'Finance',
        status: 'active',
        createdAt: '2024-01-18',
    },
    {
        id: '14',
        name: 'Leo Rodriguez',
        email: 'leo@example.com',
        role: 'Designer',
        department: 'Marketing',
        status: 'active',
        createdAt: '2024-02-08',
    },
];

const mockColumns: any[] = [
    {
        accessorKey: 'name',
        header: 'Ad',
        filterVariant: 'text',
        size: 160,
    },
    {
        accessorKey: 'email',
        header: 'Email',
        filterVariant: 'text',
        size: 240,
    },
    {
        accessorKey: 'role',
        header: 'Rol',
        filterVariant: 'text',
        size: 180,
    },
    {
        accessorKey: 'department',
        header: 'Departament',
        size: 160,
        filterVariant: 'text',
    },
    {
        accessorKey: 'status',
        header: 'Status',
        size: 160,
        filterVariant: 'text',
    },
];

const sampleProducts: Product[] = [
    { id: '1', name: 'Laptop', category: 'Electronics', price: 999.99, stock: 50, supplier: 'TechCorp' },
    { id: '2', name: 'Mouse', category: 'Electronics', price: 29.99, stock: 200, supplier: 'TechCorp' },
    { id: '3', name: 'Desk Chair', category: 'Furniture', price: 199.99, stock: 25, supplier: 'OfficeMax' },
    { id: '4', name: 'Coffee Mug', category: 'Kitchen', price: 12.99, stock: 100, supplier: 'HomeGoods' },
    { id: '5', name: 'Notebook', category: 'Stationery', price: 5.99, stock: 500, supplier: 'PaperCo' },
    { id: '6', name: 'Monitor', category: 'Electronics', price: 299.99, stock: 30, supplier: 'TechCorp' },
    { id: '7', name: 'Desk Lamp', category: 'Furniture', price: 45.99, stock: 75, supplier: 'OfficeMax' },
    { id: '8', name: 'Water Bottle', category: 'Kitchen', price: 18.99, stock: 150, supplier: 'HomeGoods' },
];

type CatalogStoryArgs = {
    multiple: boolean;
    title?: string;
    label?: string;
    selectState?: 'default' | 'success' | 'error';
    selectSize?: '36' | '44' | '48' | '52' | '28' | '24';
    selectDisabled?: boolean;
    selectDescription?: string;
    selectPlaceholder?: string;
    showMore?: boolean;
    items?: any;
    getLabel?: (item: any) => string;
    getRowId?: (item: any) => string;
    value?: any;
    onChange?: (value: any) => void;
    enableModal?: boolean;
    sizePreset?: 'md-lg' | 'lg' | 'xl' | 'xxl';
    showMoreColumns?: any[];
    totalItemCount?: number;
    onRefetch?: () => void;
    onClickNew?: () => void;
    isLoading?: boolean;
    selectProps?: any;
    totalDBRowCount?: number;
    fetchMoreData?: () => void;
    totalFetched?: number;
    isInfinite?: boolean;
    searchItems?: boolean;
    clearable?: boolean;
    icons?: Array<{ node: React.ReactNode; position: 'left' | 'right'; onClick?: () => void; style?: string }>;
    labelPosition?: 'top' | 'left';
};

const meta: Meta<CatalogStoryArgs> = {
    title: 'UI/Catalog',
    // @ts-expect-error
    component: Catalog,
    tags: ['autodocs'],
    parameters: {
        controls: {
            expanded: true,
            exclude: ['enableModal', 'sizePreset', 'showMoreColumns', 'onRefetch', 'onClickNew'],
        },
        layout: 'padded',
    },
    args: {
        multiple: false,
        title: 'Select User',
        label: 'User',
        enableModal: true,
        selectProps: {
            state: 'default',
            size: '36',
            disabled: false,
            description: 'Pick a single user',
            placeholder: undefined,
        },
        showMore: false,
        searchItems: true,
        clearable: false,
        selectSize: '36',
        selectState: 'default',
        selectDisabled: false,
        selectDescription: 'Pick a single user',
        selectPlaceholder: undefined,
        isLoading: false,
        isInfinite: false,
        showMoreColumns: mockColumns,
        sizePreset: 'md-lg',
        icons: [],
        labelPosition: 'top',
    },
    argTypes: {
        items: { control: false, description: 'Kataloqda görüntülənəcək bütün verilənlər' },

        getLabel: { control: false, description: 'Verilənlərdən etiketin alındığı funksiya' },

        getRowId: { control: false, description: 'Hər bir sətir üçün unikal ID-ni qaytaran funksiya' },

        value: { control: false, description: 'Seçilmiş olan dəyər' },

        onChange: { control: false, description: 'Seçim dəyişdikdə çağırılacaq funksiya' },

        multiple: {
            control: 'boolean',
            description: 'Bir neçə seçim etməyə icazə verir',
            defaultValue: false,
        },

        enableModal: {
            control: 'boolean',
            description: '“Bütününü göstər” modalını aktivləşdirir',
        },

        sizePreset: {
            control: { type: 'select' },
            options: ['md-lg', 'lg', 'xl', 'xxl'],
            description: 'Modalın ölçüsünü təyin etmək üçün preset seçimlərindən biri',
        },

        showMoreColumns: { control: false, description: 'Modalda göstəriləcək sütunlar' },

        totalItemCount: { control: false, description: 'Cədvəldəki ümumi elementlərin sayı' },

        onRefetch: { control: false, description: 'Modal açıldığında verilənləri yeniləmək üçün çağırılacaq callback' },
        onClickNew: {
            control: false,
            description: 'Cədvəl başlığında yeni düyməsinə kliklədikdə çağırılacaq callback',
        },

        isLoading: { control: 'boolean', description: 'Kataloq üçün yüklənmə vəziyyəti' },

        label: { control: 'text', description: 'Kataloq üçün etiket' },

        labelPosition: {
            control: { type: 'select' },
            options: ['top', 'left'],
            description: 'Etiketin mövqeyi',
            defaultValue: 'top',
        },

        title: { control: 'text', description: 'Başlıq, default yer tutucu olaraq göstəriləcək' },

        selectProps: { control: false, description: 'CatalogSelect-ə ötürüləcək əlavə parametrlər' },

        searchItems: { control: 'boolean', description: 'Seçim inputunda axtarış qutusunun göstərilməsi' },

        clearable: { control: 'boolean', description: 'Seçim inputunda təmizləmə düyməsinin göstərilməsi' },

        totalDBRowCount: { control: false, description: 'Verilənlər bazasında ümumi sətir sayı, əgər məlumdursa' },

        fetchMoreData: { control: false, description: 'Əlavə sətirləri çəkmək üçün istifadə olunan funksiya' },

        totalFetched: { control: false, description: 'İndiyə qədər yığılmış sətir sayı' },

        isInfinite: { control: false, description: 'Sonsuz yükləmə rejimi üçün parametrlər' },

        selectState: {
            control: { type: 'inline-radio' },
            options: ['default', 'success', 'error'],
            description: 'Visual vəziyyət, default olaraq "default", "success", və ya "error" ola bilər',
        },

        selectSize: {
            control: { type: 'select' },
            options: ['28', '24', '36', '44', '48', '52'],
            description: 'Seçim inputunun ölçüsü',
            defaultValue: '36',
        },

        selectDisabled: {
            control: 'boolean',
            description: 'Seçim inputunu deaktiv edir',
        },

        selectDescription: {
            control: 'text',
            description: 'Seçim inputunun altında verilən təsvir',
            defaultValue: 'Pick a single user',
        },

        selectPlaceholder: {
            control: 'object',
            description: 'Seçim inputu üçün yer tutucu (placeholder)',
        },

        showMore: {
            control: 'boolean',
            description: 'Bütün elementləri göstərmək üçün istifadə olunur',
        },
        icons: { control: false, description: 'Seçim inputunda göstəriləcək ikonlar' },
    },

    decorators: [
        (Story) => (
            <div style={{ padding: '20px', maxWidth: '600px' }}>
                <TableConfigProvider>
                    <Story />
                </TableConfigProvider>
            </div>
        ),
    ],
};

export default meta;

type Story = StoryObj<typeof Catalog>;

const onSelect =
    <T,>(setValue: React.Dispatch<React.SetStateAction<T[]>>) =>
    (selected: T | T[] | null) => {
        if (Array.isArray(selected)) setValue(selected);
        else if (selected) setValue([selected]);
        else setValue([]);
    };

const UsersTemplate = (args: any) => {
    const [value, setValue] = useState<User[]>([]);
    return (
        <Catalog<User>
            items={sampleUsers}
            getLabel={(u) => u.name}
            getRowId={(u) => u.id}
            value={value}
            onChange={onSelect<User>(setValue)}
            totalItemCount={sampleUsers.length}
            enableModal={args.showMore}
            multiple={args.multiple}
            title={args.title}
            label={args.label}
            icons={args.icons}
            clearable={args.clearable}
            searchItems={args.searchItems}
            isLoading={args.isLoading}
            labelPosition={args.labelPosition}
            totalDBRowCount={args.totalDBRowCount}
            fetchMoreData={args.fetchMoreData}
            totalFetched={args.totalFetched}
            isInfinite={args.isInfinite}
            showMoreColumns={args.showMoreColumns}
            sizePreset={args.sizePreset}
            selectProps={{
                state: args.selectState ?? 'default',
                size: args.selectSize ?? '36',
                disabled: args.selectDisabled ?? false,
                description: args.selectDescription,
                placeholder: args.selectPlaceholder,
            }}
        />
    );
};

export const Default: Story = {
    args: {
        multiple: false,
        title: 'Select User',
        label: 'User',
        enableModal: true,
        labelPosition: 'left',
        icons: [
            {
                node: <CopyIcon width={16} height={16} />,
                position: 'right',
                onClick: () => {
                    console.log('Copy icon clicked');
                },
                style: 'outline',
            },
        ],
    },
    render: (args) => <UsersTemplate {...args} />,
};

export const MultipleSelection: Story = {
    args: {
        multiple: true,
        title: 'Select Users',
        label: 'Users',
    },
    render: (args) => <UsersTemplate {...args} />,
};

export const EmptyState: Story = {
    args: {
        multiple: false,
        title: 'No items available',
        label: 'Empty Catalog',
    },
    render: (args) => {
        const [value, setValue] = useState<User[]>([]);
        return (
            <Catalog<User>
                items={[]}
                getLabel={(u) => u.name}
                getRowId={(u) => u.id}
                value={value}
                onChange={onSelect<User>(setValue)}
                totalItemCount={0}
                enableModal={false}
                multiple={args.multiple}
                title={args.title}
                label={args.label}
            />
        );
    },
};

export const DisabledState: Story = {
    args: {
        multiple: false,
        title: 'Disabled Catalog',
        label: 'Disabled',
    },
    render: (args) => <UsersTemplate {...args} />,
};

export const ProductCatalog: Story = {
    args: {
        multiple: true,
        title: 'Select Products',
        label: 'Products',
    },
    render: (args) => {
        const [value, setValue] = useState<Product[]>([]);
        return (
            <Catalog<Product>
                items={sampleProducts}
                getLabel={(p) => `${p.name} - $${p.price}`}
                getRowId={(p) => p.id}
                value={value}
                onChange={onSelect<Product>(setValue)}
                totalItemCount={sampleProducts.length}
                enableModal={false}
                multiple={args.multiple}
                title={args.title}
                label={args.label}
            />
        );
    },
};
