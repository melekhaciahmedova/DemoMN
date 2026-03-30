import React, { FC } from 'react';

import FormGrid from '@/shared/form/form-grid';
import { FolderIcon, RedErrorIcon, WarningErrorIcon, WarningYellowIcon } from '@/shared/icons';
import { cls } from '@/shared/utils';

import S_Input from '../input';
import styles from './footer.module.css';

type FooterType = 'document' | 'type-2' | 'informational' | 'row';

interface FooterProps {
    type: FooterType;
}

const Footer: FC<FooterProps> = ({ type }) => {
    return (
        <div className={styles.page}>
            {type === 'document' && (
                <div className={styles.card}>
                    <FormGrid>
                        <S_Input
                            col={1}
                            row={1}
                            labelPosition="left"
                            label="Məsul şəxs"
                            placeholder="Memmedbagir"
                            labelColSpan={2}
                            inputColSpan={2}
                        />

                        <S_Input
                            col={5}
                            row={1}
                            labelPosition="left"
                            label="Yaranma tarixi"
                            placeholder="Memmedbagir"
                            labelColSpan={2}
                            inputColSpan={2}
                        />

                        <S_Input
                            col={11}
                            row={1}
                            labelPosition="left"
                            placeholder="1000"
                            labelWidth={60}
                            label="Sənədin məbləği"
                            labelColSpan={2}
                            inputColSpan={2}
                        />
                    </FormGrid>
                </div>
            )}

            {type === 'type-2' && (
                <div className={styles.card}>
                    <FormGrid>
                        <S_Input
                            col={1}
                            row={1}
                            labelPosition="left"
                            placeholder="Memmedbagir"
                            labelWidth={45}
                            label="Məsul şəxs"
                            labelColSpan={1}
                            inputColSpan={2}
                        />

                        <S_Input
                            col={4}
                            row={1}
                            labelPosition="left"
                            placeholder="Memmedbagir"
                            labelWidth={45}
                            label="Yaranma tarixi"
                            labelColSpan={1}
                            inputColSpan={2}
                        />

                        <S_Input
                            col={7}
                            row={1}
                            labelPosition="left"
                            label="Xərclənib"
                            labelColSpan={1}
                            labelWidth={45}
                            inputColSpan={2}
                            placeholder="1000"
                        />

                        <S_Input
                            col={10}
                            row={1}
                            labelPosition="left"
                            labelWidth={45}
                            label="Artıq xərclənib"
                            labelColSpan={1}
                            placeholder="1000"
                            inputColSpan={2}
                        />
                    </FormGrid>
                </div>
            )}
            {type === 'informational' && (
                <div className={styles.card}>
                    <div className={styles.statusBlock}>
                        <div className={styles.statusHeader}>
                            <span>
                                <FolderIcon />
                            </span>
                            Müştərilərin, təchizatçıların xassələrinin doldurulması
                        </div>

                        <div className={styles.statusList}>
                            <div className={cls(styles.statusItem, styles.error)}>
                                <span>
                                    <RedErrorIcon />
                                </span>
                                -Yoxlama xətası
                            </div>

                            <div className={cls(styles.statusItem, styles.warning)}>
                                <span>
                                    <WarningErrorIcon />
                                </span>
                                -Yoxlama üçün məlumatlar kifayət deyil
                            </div>

                            <div className={cls(styles.statusItem, styles.gray)}>
                                <span>
                                    <WarningYellowIcon />
                                </span>
                                -Fəaliyyətini dayandırıb
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {type === 'row' && (
                <div className={styles.card}>
                    <FormGrid>
                        <S_Input
                            col={5}
                            row={1}
                            labelPosition="left"
                            placeholder="1000"
                            label="Alınmış məbləğ"
                            labelColSpan={1}
                            inputColSpan={3}
                            labelWidth={40}
                        />

                        <S_Input
                            col={9}
                            row={1}
                            labelPosition="left"
                            placeholder="1000"
                            label="Xərclənib"
                            labelColSpan={1}
                            inputColSpan={3}
                            labelWidth={40}
                        />

                        <S_Input
                            col={1}
                            row={2}
                            labelPosition="left"
                            placeholder="Memmedbagir"
                            label="Məsul şəxs"
                            labelColSpan={1}
                            inputColSpan={2}
                            labelWidth={40}
                        />

                        <S_Input
                            col={4}
                            row={2}
                            labelPosition="left"
                            placeholder="Memmedbagir"
                            label="Yaranma tarixi"
                            labelColSpan={1}
                            inputColSpan={2}
                            labelWidth={45}
                        />

                        <S_Input
                            col={7}
                            row={2}
                            labelPosition="left"
                            label="Xərclənib"
                            placeholder="1000"
                            labelColSpan={1}
                            inputColSpan={2}
                            labelWidth={40}
                        />

                        <S_Input
                            col={10}
                            row={2}
                            labelPosition="left"
                            label="Artıq xərclənib"
                            placeholder="1000"
                            labelColSpan={1}
                            inputColSpan={2}
                            labelWidth={40}
                        />
                    </FormGrid>
                </div>
            )}
        </div>
    );
};

export default Footer;
