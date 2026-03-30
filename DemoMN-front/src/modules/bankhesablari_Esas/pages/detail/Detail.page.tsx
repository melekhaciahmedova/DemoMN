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
import Bankhesablari_EsasTab from './tabs/bankhesablari_Esas';
import { bankhesablari_EsasService } from '../../services/Bankhesablari_Esas.service';



const Detail_Page = () => {
    const { id } = useParams();
    const isEditMode = id !== undefined && id !== 'create';
    const [searchParams, setSearchParams] = useSearchParams();

    const tabFromQuery = searchParams.get('tab') ?? outerTabs[0].key;
    const [activeTab, setActiveTab] = useState(tabFromQuery);
    const [loading, setLoading] = useState(false);

    
    const [notificationKeys, setNotificationKeys] = useState<string[]>([]);

    const [tabStates, setTabStates] = useState<Record<string, any>>({
        bankhesablari_Esas: {
            adi: '',
            muessise_TabelimuessiselerId: '',
            hesabinNovuId: '',
            hesabinnomresi: '',
            xezinehesabkodu: '',
            valyutamezenneleriId: '',
            isOlkeDaxilinde: null,
            esashesab: '',
            muxbirlesmedenezerealma: '',
            odemeuzreerizelerolmadanpulvesaitlerininsilinmesineicazever: '',
            hesabbaglidir: '',
            odenisinicramuddetigun: '',
            esas_Bankrekvizitlerinideyis: '',
            esas_BEK: '',
            esas_SWIFTBIC: '',
            esas_Adi: '',
            esas_Muxbirhesab: '',
            esas_Seher: '',
            null_Odemelerdigerbankdaacilmismuxbirhesablarvasitesileaparilir: '',
            null_Bankrekvizitlerinideyis: '',
            null_BEK: '',
            null_SWIFTBIC: '',
            null_Muxbirhesab: '',
            null_Adi: '',
            null_Seher: '',
        },


    });

    const [dirtyTabs, setDirtyTabs] = useState<Set<string>>(new Set());
    const navigate = useNavigate();

    const tabRefs: Record<string, React.RefObject<TabRef>> = {
	bankhesablari_Esas: useRef<TabRef>(null),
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
            bankhesablari_EsasService.getById(id).then(data => {
                const extractedData = data.data || data;



                setTabStates({
                    bankhesablari_Esas: {
                        adi: extractedData.adi || data.Adi || '',
                        muessise_TabelimuessiselerId: extractedData.muessise_TabelimuessiselerId || data.Muessise_TabelimuessiselerId || null,
                        hesabinNovuId: extractedData.hesabinNovuId || data.HesabinNovuId || null,
                        hesabinnomresi: extractedData.hesabinnomresi || data.Hesabinnomresi || '',
                        xezinehesabkodu: extractedData.xezinehesabkodu || data.Xezinehesabkodu || '',
                        valyutamezenneleriId: extractedData.valyutamezenneleriId || data.ValyutamezenneleriId || null,
                        isOlkeDaxilinde: extractedData.isOlkeDaxilinde || data.IsOlkeDaxilinde || null,
                        esashesab: extractedData.esashesab || data.Esashesab || '',
                        muxbirlesmedenezerealma: extractedData.muxbirlesmedenezerealma || data.Muxbirlesmedenezerealma || '',
                        odemeuzreerizelerolmadanpulvesaitlerininsilinmesineicazever: extractedData.odemeuzreerizelerolmadanpulvesaitlerininsilinmesineicazever || data.Odemeuzreerizelerolmadanpulvesaitlerininsilinmesineicazever || '',
                        hesabbaglidir: extractedData.hesabbaglidir || data.Hesabbaglidir || '',
                        odenisinicramuddetigun: extractedData.odenisinicramuddetigun || data.Odenisinicramuddetigun || '',
                        esas_Bankrekvizitlerinideyis: extractedData.esas_Bankrekvizitlerinideyis || data.Esas_Bankrekvizitlerinideyis || '',
                        esas_BEK: extractedData.esas_BEK || data.Esas_BEK || '',
                        esas_SWIFTBIC: extractedData.esas_SWIFTBIC || data.Esas_SWIFTBIC || '',
                        esas_Adi: extractedData.esas_Adi || data.Esas_Adi || '',
                        esas_Muxbirhesab: extractedData.esas_Muxbirhesab || data.Esas_Muxbirhesab || '',
                        esas_Seher: extractedData.esas_Seher || data.Esas_Seher || '',
                        null_Odemelerdigerbankdaacilmismuxbirhesablarvasitesileaparilir: extractedData.null_Odemelerdigerbankdaacilmismuxbirhesablarvasitesileaparilir || data.Null_Odemelerdigerbankdaacilmismuxbirhesablarvasitesileaparilir || '',
                        null_Bankrekvizitlerinideyis: extractedData.null_Bankrekvizitlerinideyis || data.Null_Bankrekvizitlerinideyis || '',
                        null_BEK: extractedData.null_BEK || data.Null_BEK || '',
                        null_SWIFTBIC: extractedData.null_SWIFTBIC || data.Null_SWIFTBIC || '',
                        null_Muxbirhesab: extractedData.null_Muxbirhesab || data.Null_Muxbirhesab || '',
                        null_Adi: extractedData.null_Adi || data.Null_Adi || '',
                        null_Seher: extractedData.null_Seher || data.Null_Seher || '',
                    },


                });
            });
        }
    }, [id]);



    const executeTabRequests = async (tabs: string[], parentId: string) => {
        const requests = tabs.map(tab => {
            const data = useNormalize(tabStates[tab]);

            switch (tab) {
                case 'bankhesablari_Esas':
                    return { tab, promise: bankhesablari_EsasService.update(parentId, data) };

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

    const createBankhesablari_Esas = async () => {
        try {
            const res = await bankhesablari_EsasService.create(
                useNormalize(tabStates.bankhesablari_Esas)
            );

            return res.data?.id || res.id;
        } catch (err: any) {
            setNotificationKeys(['bankhesablari_Esas']);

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
                if (!dirtyTabs.has('bankhesablari_Esas')) {
                    showToast({
                        label: 'Əvvəlcə bankhesablari_Esas məlumatları doldurun',
                        type: 'warning',
                    });
                    return;
                }

                const newId = await createBankhesablari_Esas();

                if (!newId) throw new Error('bankhesablari_Esas ID alınmadı');

                setDirtyTabs(prev => {
                    const next = new Set(prev);
                    next.delete('bankhesablari_Esas');
                    return next;
                });

                const otherTabs = [...dirtyTabs].filter(t => t !== 'bankhesablari_Esas');
                const errorTabs = await executeTabRequests(otherTabs, newId);

                if (errorTabs.length) {
                    setNotificationKeys(errorTabs);
                    showToast({ label: 'Bəzi tablarda xəta var!', type: 'error' });
                    return;
                }

                showToast({ label: 'Uğurla yaradıldı!', type: 'success' });

                resetForm();
                setDirtyTabs(new Set());

                if (shouldNavigate) navigate('/bankhesablari_Esas');
                return;
            }

            if (!dirtyTabs.size) {
                showToast({ label: 'Heç bir dəyişiklik edilməyib', type: 'info' });
                if (shouldNavigate) navigate('/bankhesablari_Esas');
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

            if (shouldNavigate) navigate('/bankhesablari_Esas');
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
            case 'bankhesablari_Esas': return <Bankhesablari_EsasTab ref={tabRefs.bankhesablari_Esas} {...props('bankhesablari_Esas')} />;
        }

    };

    return (
        <>
            <HeaderPanel label={``} />
            <ActionPanel
                rows={[{
                    type: 'document',
                    write: true, writeAndClose: true, reports: true,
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