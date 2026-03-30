import React, { useRef } from 'react';

import { AttachmenIcon, CloseIcon, CopyIcon, EditIcon } from '@/shared/icons';

import { S_Button } from '@/ui';
import File_Upload from '@/ui/file-upload';

import styles from './style.module.css';

type UploadSectionProps = {
    title: string;
    description: string;
    hint: string;
};

const UploadSection = ({ title, description, hint }: UploadSectionProps) => {
    const inputRef = useRef<HTMLInputElement>(null);

    return (
        <div className={styles.section}>
            <div className={styles.root}>
                <div className={styles.section}>
                    <div className={styles.toolbar}>
                        <S_Button type="button" variant="primary" color="secondary">
                            <EditIcon width={16} height={16} />
                        </S_Button>
                        <S_Button type="button" variant="primary" color="secondary">
                            <CloseIcon width={12} height={12} />
                        </S_Button>
                        <S_Button type="button" variant="primary" color="secondary">
                            <AttachmenIcon width={16} height={16} />
                        </S_Button>
                        <S_Button type="button" variant="primary" color="secondary">
                            Qoşma fayllardan seç
                        </S_Button>
                    </div>
                    <File_Upload
                        onChange={(files) => console.log('Logo:', files)}
                        direction="horizontal"
                        progressPosition="right"
                        title="Logo əlavə et"
                        description="JPEG, PNG, PDF and MP4 format, up to 60MB"
                    />
                    <p className={styles.text}>
                        Ödəniş hesabı, "Kommersiya təklifi", "Müştərinin sifarişi", "Əmtəe çeki" sənədlərinin çap
                        formalarında loqotip istifadə olunacaqdır.
                    </p>
                </div>

                <div className={styles.section}>
                    <div className={styles.toolbar}>
                        <S_Button type="button" variant="primary" color="secondary">
                            <EditIcon width={16} height={16} />
                        </S_Button>
                        <S_Button type="button" variant="primary" color="secondary">
                            <CloseIcon width={12} height={12} />
                        </S_Button>
                        <S_Button type="button" variant="primary" color="secondary">
                            <CopyIcon width={16} height={16} />
                        </S_Button>
                        <S_Button type="button" variant="primary" color="secondary">
                            Qoşma fayllardan seç
                        </S_Button>
                    </div>
                    <File_Upload
                        onChange={(files) => console.log('Faksimilə:', files)}
                        direction="horizontal"
                        progressPosition="right"
                        title="Logo əlavə et"
                        description="JPEG, PNG, PDF and MP4 format, up to 60MB"
                    />
                    <p className={styles.text}>
                        Faksimilə möhür "Ödənişe hesab" sənədinin çap formasında istifadə ediləcək.
                    </p>
                </div>
            </div>
        </div>
    );
};

const PrintSettingsTab = () => {
    return (
        <div className={styles.root}>
            <UploadSection
                title="Logo əlavə et"
                description="JPEG, PNG, PDF and MP4 format, up to 60MB"
                hint='Ödəniş hesabı, "Kommersiya təklifi", "Müştərinin sifarişi", "Əmtəe çeki" sənədlərinin çap formalarında loqotip istifadə olunacaqdır.'
            />
        </div>
    );
};

export default PrintSettingsTab;
