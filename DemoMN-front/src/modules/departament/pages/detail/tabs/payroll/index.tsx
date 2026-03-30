import React, { useState } from 'react';

import { S_Button, S_Catalog } from '@/ui';

import styles from './style.module.css';

type InfoSectionProps = {
    title: string;
    items: string[];
    onEdit: () => void;
};

type MonthItem = {
    id: string;
    name: string;
};

const monthItems: MonthItem[] = [
    { id: '1', name: 'Yanvar' },
    { id: '2', name: 'Fevral' },
    { id: '3', name: 'Mart' },
    { id: '4', name: 'Aprel' },
    { id: '5', name: 'May' },
    { id: '6', name: 'İyun' },
    { id: '7', name: 'İyul' },
    { id: '8', name: 'Avqust' },
    { id: '9', name: 'Sentyabr' },
    { id: '10', name: 'Oktyabr' },
    { id: '11', name: 'Noyabr' },
    { id: '12', name: 'Dekabr' },
];

const sections = [
    {
        title: 'Rayon əmsalı, əməkdaşların iş qrafiki',
        items: [
            'Rayon əmsalı tətbiq olunmur. Şimalda işə görə əlavə tətbiq olunmur. PF ərazi şərtləri: qeyd edilməyib.',
            'Əməkdaşların iş qrafiki: qeyd edilməyib.',
        ],
    },
    {
        title: 'Kadr uçotu parametrləri və əmək haqqının hesablanması',
        items: [
            'Tarif növü: qeyd edilməyib.',
            'SSF-ə BH və PX ödəyələrinin dərəcəsi: 0.2',
            'SSF-da müavinətlərin uçotu: sığortaçı (müəssisə) tərəfindən yerinə yetirilir.',
            'Standart çıxılmalar tətbiq olunmur.',
            'Kadr sənədlərində əməkdaşın məzuniyyət hüququna nəzarət etmək: xeyr.',
        ],
    },
    {
        title: 'Əmək haqqının mühasibat uçotu və ödənilməsi',
        items: [
            'Maliyyələşdirmə maddəsi: qeyd edilməyib.',
            'Əmək haqqının ödənilmə yeri/qaydası uçotunda əks olunma üsulu: qeyd edilməyib.',
            'ÖGVV-ə aid olması: qeyd edilməyib.',
            'Avansın ödənilməsi üçün son tarix: qeyd edilməyib.',
            'Əmək haqqının ödənilməsi üçün son tarix: qeyd edilməyib.',
        ],
    },
];

const InfoSection = ({ title, items, onEdit }: InfoSectionProps) => (
    <div className={styles.infoSection}>
        <div className={styles.infoContent}>
            <h3 className={styles.infoTitle}>{title}</h3>
            <div className={styles.infoItems}>
                {items.map((item, i) => (
                    <p key={i} className={styles.infoItem}>
                        {item}
                    </p>
                ))}
            </div>
        </div>
        <S_Button type="button" variant="primary" color="secondary" onClick={onEdit}>
            Dəyiş
        </S_Button>
    </div>
);

const PayrollTab = () => {
    const [selectedMonth, setSelectedMonth] = useState<MonthItem[]>([]);

    return (
        <div className={styles.root}>
            <div className={styles.header}>
                <div className={styles.catalogWrapper}>
                    <S_Catalog<MonthItem>
                        items={monthItems}
                        getLabel={(item) => item.name}
                        getRowId={(item) => item.id}
                        value={selectedMonth}
                        onChange={(val) => {
                            if (!val) return setSelectedMonth([]);
                            setSelectedMonth(Array.isArray(val) ? val : [val]);
                        }}
                        multiple={false}
                        enableModal={true}
                        sizePreset="md-lg"
                        totalItemCount={monthItems.length}
                        label="Əmək haqqının böl..."
                        title="Aylara görə paylayın"
                        searchItems={true}
                        clearable={true}
                        labelPosition="left"
                    />
                </div>
            </div>

            <div className={styles.sections}>
                {sections.map((section, i) => (
                    <InfoSection
                        key={i}
                        title={section.title}
                        items={section.items}
                        onEdit={() => console.log('Edit:', section.title)}
                    />
                ))}
            </div>
        </div>
    );
};

export default PayrollTab;
