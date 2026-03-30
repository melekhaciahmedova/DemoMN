import React from 'react';

import { S_Button } from '@/ui';

import styles from './style.module.css';

type InfoSectionProps = {
    title: string;
    description: string;
    onEdit?: () => void;
    extra?: React.ReactNode;
};

type StatusItemProps = {
    label: string;
    status: string;
    showIcon?: boolean;
};

const InfoSection = ({ title, description, onEdit, extra }: InfoSectionProps) => (
    <div className={styles.infoSection}>
        <div className={styles.infoContent}>
            <h3 className={styles.infoTitle}>{title}</h3>
            <p className={styles.infoDesc}>{description}</p>
        </div>
        <div className={styles.infoRight}>
            {extra}
            {onEdit && (
                <S_Button type="button" variant="primary" color="secondary" onClick={onEdit}>
                    Dəyiş
                </S_Button>
            )}
        </div>
    </div>
);

const StatusItem = ({ label, status, showIcon = false }: StatusItemProps) => (
    <div className={styles.statusItem}>
        {showIcon && (
            <span className={styles.statusIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="10" stroke="#12B76A" strokeWidth="2" />
                    <path
                        d="M8 12l3 3 5-5"
                        stroke="#12B76A"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </svg>
            </span>
        )}
        <span className={styles.statusLabel}>{label}</span>
        <span className={styles.statusValue}>{status}</span>
    </div>
);

const Registration = () => (
    <div className={styles.root}>
        <InfoSection
            title="Təsnifçilər"
            description="ÜTHFT: qeyd edilməyib. Təşkilati-hüquqi forma: qeyd edilməyib. ÜMFT: qeyd edilməyib. Mülkiyyət forması: qeyd edilməyib. ÜİFNT: qeyd edilməyib (fəaliyyət növü: qeyd edilməyib). ÜİFNT2: qeyd edilməyib (fəaliyyət növü: qeyd edilməyib). ÜXTST: qeyd edilməyib."
            onEdit={() => console.log('Təsnifçilər edit')}
        />

        <InfoSection
            title="Pensiya fondu"
            description="Qeydiyyat nömrəsi: qeyd edilməyib. Orqanın kodu: qeyd edilməyib. Ölkəzi orqanının adı: qeyd edilməyib."
            onEdit={() => console.log('Pensiya fondu edit')}
        />

        <InfoSection
            title="Sosial sığorta fondu"
            description="Tabelilik kodu: qeyd edilməyib. Qeydiyyat nömrəsi: qeyd edilməyib. Ərazi orqanının adı: qeyd edilməyib."
            onEdit={() => console.log('Sosial sığorta fondu edit')}
        />

        <InfoSection
            title="İcbari tibbi sığorta fondu"
            description="Qeydiyyat nömrəsi: qeyd edilməyib."
            onEdit={() => console.log('İcbari tibbi sığorta fondu edit')}
        />

        <InfoSection
            title="Dövlət orqanları ilə sənəd dövriyyəsi"
            description="Hesabatları qəbul edən vergi orqanının kodu, qeyd edilməyib. Dövlət statistikaları Federal xidməti orqanının kodu, qeyd edilməyib."
            extra={
                <div className={styles.linksBox}>
                    <span className={styles.linksTitle}>Bağlantılar</span>
                    <button className={styles.linkBtn} type="button">
                        1C-Hesabatlılığa qoşulmaya dair ərizə
                    </button>
                    <button className={styles.linkBtn} type="button">
                        Ərizələrin siyahısı
                    </button>
                </div>
            }
        />

        <div className={styles.statusRow}>
            <StatusItem label="FVX, RPF, Rossat" status="İstifadə olunmur" />
            <StatusItem label="SSF" status="İstifadə olunmur" />
        </div>

        <div className={styles.statusRow}>
            <StatusItem label="ABT" status="İstifadə olunmur" showIcon />
            <StatusItem label="RPN" status="İstifadə olunmur" showIcon />
            <StatusItem label="FGX" status="İstifadə olunmur" showIcon />
        </div>

        <InfoSection
            title="Qeydiyyat yeri"
            description="Xarici müəssisə deyil. Qeydiyyatdan keçməyib Xüsusi iqtisadi zonada."
            onEdit={() => console.log('Qeydiyyat yeri edit')}
        />
    </div>
);

export default Registration;
