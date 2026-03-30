import React, { useEffect, useRef, useState } from 'react';
import ActionPanel from '@/ui/action-panel';
import { HeaderPanel } from '@/ui/header-panel';
import styles from '@/app/main.module.css';
import S_FormTab from '@/ui/form-tab';
import { useNavigate, useParams, useSearchParams } from 'react-router';
import { TabRef } from '../../types/tab-ref';
import { outerTabs } from './tabs/tabs';
import { showToast } from '@/ui/toast/showToast';
import { useErrorConvert, useNormalize } from '@/shared/hooks';
import Kontragentler_UmumimelumatTab from './tabs/kontragentler_Umumimelumat';
import { kontragentler_UmumimelumatService } from '../../services/Kontragentler_Umumimelumat.service';



const Detail_Page = () => {
    const { id } = useParams();
    const isEditMode = id !== undefined && id !== 'create';
    const [searchParams, setSearchParams] = useSearchParams();

    const tabFromQuery = searchParams.get('tab') ?? outerTabs[0].key;
    const [activeTab, setActiveTab] = useState(tabFromQuery);
    const [loading, setLoading] = useState(false);

    
    const [notificationKeys, setNotificationKeys] = useState<string[]>([]);

    const [tabStates, setTabStates] = useState<Record<string, any>>({
        kontragentler_Umumimelumat: {
            kontragentinNovuId: '',
            kodu: '',
            qeydiyyattarixi: '',
            qishuqadi: '',
            tevelludu: '',
            cinsId: '',
            esasmenecer: '',
            seher: '',
            vOEN: '',
            aSK: '',
            mTUTuzrekod: '',
            techizatci: '',
            musteri: '',
            sairmunasibetler: '',
            rabiteprovayderi: '',
            eDVteqdimedir: '',
        },


    });

    const [dirtyTabs, setDirtyTabs] = useState<Set<string>>(new Set());
    const navigate = useNavigate();

    const tabRefs: Record<string, React.RefObject<TabRef>> = {
	kontragentler_Umumimelumat: useRef<TabRef>(null),
};

    const updateTabState = (tab: string, values: any) => {
        setTabStates(prev => ({
            ...prev,
            [tab]: {
                ...prev[tab],
                ...values
            }
        }));
        setDirtyTabs(prev => new Set(prev).add(tab));
    };

    const handleTabChange = (key: string) => {
        setActiveTab(key);
        setSearchParams({ tab: key });
    };

    useEffect(() => {
        const tab = searchParams.get('tab');
        if (tab && tab !== activeTab) setActiveTab(tab);
    }, [searchParams]);

    const [errors, setErrors] = useState<Record<string, string[]>>({});

    const resetValues = (value: any): any => {
        if (Array.isArray(value)) return [];

        if (value !== null && typeof value === 'object') {
            const result: Record<string, any> = {};

            Object.keys(value).forEach((key) => {
                result[key] = resetValues(value[key]);
            });

            return result;
        }

        if (typeof value === 'string') return '';
        if (typeof value === 'number') return '';
        if (typeof value === 'boolean') return false;

        return '';
    };

    const resetForm = () => {
        setTabStates(resetValues(tabStates));
        setDirtyTabs(new Set());
    };

    useEffect(() => {
        resetForm();

        if (id) {
            kontragentler_UmumimelumatService.getById(id).then(data => {
                const extractedData = data.data || data;



                setTabStates({
                    kontragentler_Umumimelumat: {
                        kontragentinNovuId: extractedData.kontragentinNovuId || data.KontragentinNovuId || null,
                        kodu: extractedData.kodu || data.Kodu || '',
                        qeydiyyattarixi: extractedData.qeydiyyattarixi || data.Qeydiyyattarixi || '',
                        qishuqadi: extractedData.qishuqadi || data.Qishuqadi || '',
                        tevelludu: extractedData.tevelludu || data.Tevelludu || '',
                        cinsId: extractedData.cinsId || data.CinsId || null,
                        esasmenecer: extractedData.esasmenecer || data.Esasmenecer || '',
                        seher: extractedData.seher || data.Seher || '',
                        vOEN: extractedData.vOEN || data.VOEN || '',
                        aSK: extractedData.aSK || data.ASK || '',
                        mTUTuzrekod: extractedData.mTUTuzrekod || data.MTUTuzrekod || '',
                        techizatci: extractedData.techizatci || data.Techizatci || '',
                        musteri: extractedData.musteri || data.Musteri || '',
                        sairmunasibetler: extractedData.sairmunasibetler || data.Sairmunasibetler || '',
                        rabiteprovayderi: extractedData.rabiteprovayderi || data.Rabiteprovayderi || '',
                        eDVteqdimedir: extractedData.eDVteqdimedir || data.EDVteqdimedir || '',
                    },


                });
            });
        }
    }, [id]);



    const executeTabRequests = async (tabs: string[], parentId: string) => {
        const requests = tabs.map(tab => {
            const data = useNormalize(tabStates[tab]);

            switch (tab) {
                case 'kontragentler_Umumimelumat':
                    return { tab, promise: kontragentler_UmumimelumatService.update(parentId, data) };

                default:
                    return null;
            }
        }).filter(Boolean) as { tab: string; promise: Promise<any> }[];

        if (!requests.length) return [];

        const results = await Promise.allSettled(requests.map(r => r.promise));

        return results
            .map((r, i) => (r.status === 'rejected' ? requests[i].tab : null))
            .filter(Boolean) as string[];
    };

    const createKontragentler_Umumimelumat = async () => {
        try {
            const res = await kontragentler_UmumimelumatService.create(
                useNormalize(tabStates.kontragentler_Umumimelumat)
            );

            return res.data?.id || res.id;
        } catch (err: any) {
            setNotificationKeys(['kontragentler_Umumimelumat']);

            const errorData = err?.data;

            showToast({
                label: errorData?.message || errorData?.title || 'Xəta baş verdi',
                type: 'error',
            });

            const parsed = useErrorConvert(errorData);
            setErrors(parsed);

            throw err;
        }
    };


    const handleWrite = async (shouldNavigate = false) => {
        try {
            setLoading(true);
            setErrors({});
            setNotificationKeys([]);

            if (!isEditMode) {
                if (!dirtyTabs.has('kontragentler_Umumimelumat')) {
                    showToast({
                        label: 'Əvvəlcə kontragentler_Umumimelumat məlumatları doldurun',
                        type: 'warning',
                    });
                    return;
                }

                const newId = await createKontragentler_Umumimelumat();

                if (!newId) throw new Error('kontragentler_Umumimelumat ID alınmadı');

                setDirtyTabs(prev => {
                    const next = new Set(prev);
                    next.delete('kontragentler_Umumimelumat');
                    return next;
                });

                const otherTabs = [...dirtyTabs].filter(t => t !== 'kontragentler_Umumimelumat');
                const errorTabs = await executeTabRequests(otherTabs, newId);

                if (errorTabs.length) {
                    setNotificationKeys(errorTabs);
                    showToast({ label: 'Bəzi tablarda xəta var!', type: 'error' });
                    return;
                }

                showToast({ label: 'Uğurla yaradıldı!', type: 'success' });

                resetForm();
                setDirtyTabs(new Set());

                if (shouldNavigate) navigate('/kontragentler_Umumimelumat');
                return;
            }

            if (!dirtyTabs.size) {
                showToast({ label: 'Heç bir dəyişiklik edilməyib', type: 'info' });
                if (shouldNavigate) navigate('/kontragentler_Umumimelumat');
                return;
            }

            const errorTabs = await executeTabRequests([...dirtyTabs], id!);

            if (errorTabs.length) {
                setNotificationKeys(errorTabs);
                showToast({ label: 'Bəzi tablarda xəta var!', type: 'error' });
                return;
            }

            showToast({ label: 'Uğurla yadda saxlanıldı!', type: 'success' });

            resetForm();

            if (shouldNavigate) navigate('/kontragentler_Umumimelumat');
        } finally {
            setLoading(false);
        }
    };

    const renderTab = () => {
        const props = (key: string) => ({
            values: tabStates[key],
            onChange: (vals: any) => updateTabState(key, vals),
            errors: errors,
        });

        switch (activeTab) {
            case 'kontragentler_Umumimelumat': return <Kontragentler_UmumimelumatTab ref={tabRefs.kontragentler_Umumimelumat} {...props('kontragentler_Umumimelumat')} />;
        }

    };

    return (
        <>
            <HeaderPanel label={``} />
            <ActionPanel
                rows={[{
                    type: 'document',
                    write: true, writeAndClose: true, create: true, refresh: true,
                    onWrite: () => handleWrite(false),
                    onWriteAndClose: () => handleWrite(true),
                    onConfirm: () => handleWrite(false),
                    onConfirmAndClose: () => handleWrite(true),
                    onPrint: () => window.print(),
                    onHistory: () => { },
                    onFiles: () => { },
                    onReports: () => { },
                }]}
            />
            <section className={styles.main}>
                <S_FormTab
                    tabs={outerTabs}
                    active={activeTab}
                    onChange={handleTabChange}
                    notificationKeys={notificationKeys}
                />
                <div
                    className={styles.content}
                    style={{ borderRadius: activeTab === outerTabs[0].key ? '0px 12px 12px 12px' : 12 }}
                >
                    {renderTab()}
                </div>
            </section>
        </>
    );
};

export default Detail_Page;