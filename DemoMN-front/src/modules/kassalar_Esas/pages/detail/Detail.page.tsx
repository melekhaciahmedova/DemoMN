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
import Kassalar_EsasTab from './tabs/kassalar_Esas';
import { kassalar_EsasService } from '../../services/Kassalar_Esas.service';



const Detail_Page = () => {
    const { id } = useParams();
    const isEditMode = id !== undefined && id !== 'create';
    const [searchParams, setSearchParams] = useSearchParams();

    const tabFromQuery = searchParams.get('tab') ?? outerTabs[0].key;
    const [activeTab, setActiveTab] = useState(tabFromQuery);
    const [loading, setLoading] = useState(false);

    
    const [notificationKeys, setNotificationKeys] = useState<string[]>([]);

    const [tabStates, setTabStates] = useState<Record<string, any>>({
        kassalar_Esas: {
            adi: '',
            muessise_TabelimuessiselerId: '',
            valyuta: '',
            catalog69c9533c035ef67479d606c9_EsasId: '',
            identifikasiya: '',
        },


    });

    const [dirtyTabs, setDirtyTabs] = useState<Set<string>>(new Set());
    const navigate = useNavigate();

    const tabRefs: Record<string, React.RefObject<TabRef>> = {
	kassalar_Esas: useRef<TabRef>(null),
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
            kassalar_EsasService.getById(id).then(data => {
                const extractedData = data.data || data;



                setTabStates({
                    kassalar_Esas: {
                        adi: extractedData.adi || data.Adi || '',
                        muessise_TabelimuessiselerId: extractedData.muessise_TabelimuessiselerId || data.Muessise_TabelimuessiselerId || null,
                        valyuta: extractedData.valyuta || data.Valyuta || '',
                        catalog69c9533c035ef67479d606c9_EsasId: extractedData.catalog69c9533c035ef67479d606c9_EsasId || data.Catalog69c9533c035ef67479d606c9_EsasId || null,
                        identifikasiya: extractedData.identifikasiya || data.Identifikasiya || '',
                    },


                });
            });
        }
    }, [id]);



    const executeTabRequests = async (tabs: string[], parentId: string) => {
        const requests = tabs.map(tab => {
            const data = useNormalize(tabStates[tab]);

            switch (tab) {
                case 'kassalar_Esas':
                    return { tab, promise: kassalar_EsasService.update(parentId, data) };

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

    const createKassalar_Esas = async () => {
        try {
            const res = await kassalar_EsasService.create(
                useNormalize(tabStates.kassalar_Esas)
            );

            return res.data?.id || res.id;
        } catch (err: any) {
            setNotificationKeys(['kassalar_Esas']);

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
                if (!dirtyTabs.has('kassalar_Esas')) {
                    showToast({
                        label: 'Əvvəlcə kassalar_Esas məlumatları doldurun',
                        type: 'warning',
                    });
                    return;
                }

                const newId = await createKassalar_Esas();

                if (!newId) throw new Error('kassalar_Esas ID alınmadı');

                setDirtyTabs(prev => {
                    const next = new Set(prev);
                    next.delete('kassalar_Esas');
                    return next;
                });

                const otherTabs = [...dirtyTabs].filter(t => t !== 'kassalar_Esas');
                const errorTabs = await executeTabRequests(otherTabs, newId);

                if (errorTabs.length) {
                    setNotificationKeys(errorTabs);
                    showToast({ label: 'Bəzi tablarda xəta var!', type: 'error' });
                    return;
                }

                showToast({ label: 'Uğurla yaradıldı!', type: 'success' });

                resetForm();
                setDirtyTabs(new Set());

                if (shouldNavigate) navigate('/kassalar_Esas');
                return;
            }

            if (!dirtyTabs.size) {
                showToast({ label: 'Heç bir dəyişiklik edilməyib', type: 'info' });
                if (shouldNavigate) navigate('/kassalar_Esas');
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

            if (shouldNavigate) navigate('/kassalar_Esas');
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
            case 'kassalar_Esas': return <Kassalar_EsasTab ref={tabRefs.kassalar_Esas} {...props('kassalar_Esas')} />;
        }

    };

    return (
        <>
            <HeaderPanel label={`Kassalar`} />
            <ActionPanel
                rows={[{
                    type: 'document',
                    write: true, writeAndClose: true,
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