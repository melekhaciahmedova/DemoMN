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
import Teserrufatemeliyyatlari_EsasTab from './tabs/teserrufatemeliyyatlari_Esas';
import { teserrufatemeliyyatlari_EsasService } from '../../services/Teserrufatemeliyyatlari_Esas.service';



const Detail_Page = () => {
    const { id } = useParams();
    const isEditMode = id !== undefined && id !== 'create';
    const [searchParams, setSearchParams] = useSearchParams();

    const tabFromQuery = searchParams.get('tab') ?? outerTabs[0].key;
    const [activeTab, setActiveTab] = useState(tabFromQuery);
    const [loading, setLoading] = useState(false);

    
    const [notificationKeys, setNotificationKeys] = useState<string[]>([]);

    const [tabStates, setTabStates] = useState<Record<string, any>>({
        teserrufatemeliyyatlari_Esas: {
            adi: '',
            tamadi: '',
            teserrufatemeliyyatlari: '',
            tesnifatkodununkateqoriyasi_Id: '',
            istifadeet_Budcelesmede: '',
            istifadeet_Beynelxalqucotda: '',
            istifadeet_Secimucun: '',
            istifadeet_Senedlerreyestrinde: '',
            istifadeet_Girismehdudiyyetleriucun: '',
            melumatMenbeyiId: '',
            medaxilId: '',
            mexaricId: '',
        },


    });

    const [dirtyTabs, setDirtyTabs] = useState<Set<string>>(new Set());
    const navigate = useNavigate();

    const tabRefs: Record<string, React.RefObject<TabRef>> = {
	teserrufatemeliyyatlari_Esas: useRef<TabRef>(null),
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
            teserrufatemeliyyatlari_EsasService.getById(id).then(data => {
                const extractedData = data.data || data;



                setTabStates({
                    teserrufatemeliyyatlari_Esas: {
                        adi: extractedData.adi || data.Adi || '',
                        tamadi: extractedData.tamadi || data.Tamadi || '',
                        teserrufatemeliyyatlari: extractedData.teserrufatemeliyyatlari || data.Teserrufatemeliyyatlari || '',
                        tesnifatkodununkateqoriyasi_Id: extractedData.tesnifatkodununkateqoriyasi_Id || data.Tesnifatkodununkateqoriyasi_Id || null,
                        istifadeet_Budcelesmede: extractedData.istifadeet_Budcelesmede || data.Istifadeet_Budcelesmede || '',
                        istifadeet_Beynelxalqucotda: extractedData.istifadeet_Beynelxalqucotda || data.Istifadeet_Beynelxalqucotda || '',
                        istifadeet_Secimucun: extractedData.istifadeet_Secimucun || data.Istifadeet_Secimucun || '',
                        istifadeet_Senedlerreyestrinde: extractedData.istifadeet_Senedlerreyestrinde || data.Istifadeet_Senedlerreyestrinde || '',
                        istifadeet_Girismehdudiyyetleriucun: extractedData.istifadeet_Girismehdudiyyetleriucun || data.Istifadeet_Girismehdudiyyetleriucun || '',
                        melumatMenbeyiId: extractedData.melumatMenbeyiId || data.MelumatMenbeyiId || null,
                        medaxilId: extractedData.medaxilId || data.MedaxilId || null,
                        mexaricId: extractedData.mexaricId || data.MexaricId || null,
                    },


                });
            });
        }
    }, [id]);



    const executeTabRequests = async (tabs: string[], parentId: string) => {
        const requests = tabs.map(tab => {
            const data = useNormalize(tabStates[tab]);

            switch (tab) {
                case 'teserrufatemeliyyatlari_Esas':
                    return { tab, promise: teserrufatemeliyyatlari_EsasService.update(parentId, data) };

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

    const createTeserrufatemeliyyatlari_Esas = async () => {
        try {
            const res = await teserrufatemeliyyatlari_EsasService.create(
                useNormalize(tabStates.teserrufatemeliyyatlari_Esas)
            );

            return res.data?.id || res.id;
        } catch (err: any) {
            setNotificationKeys(['teserrufatemeliyyatlari_Esas']);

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
                if (!dirtyTabs.has('teserrufatemeliyyatlari_Esas')) {
                    showToast({
                        label: 'Əvvəlcə teserrufatemeliyyatlari_Esas məlumatları doldurun',
                        type: 'warning',
                    });
                    return;
                }

                const newId = await createTeserrufatemeliyyatlari_Esas();

                if (!newId) throw new Error('teserrufatemeliyyatlari_Esas ID alınmadı');

                setDirtyTabs(prev => {
                    const next = new Set(prev);
                    next.delete('teserrufatemeliyyatlari_Esas');
                    return next;
                });

                const otherTabs = [...dirtyTabs].filter(t => t !== 'teserrufatemeliyyatlari_Esas');
                const errorTabs = await executeTabRequests(otherTabs, newId);

                if (errorTabs.length) {
                    setNotificationKeys(errorTabs);
                    showToast({ label: 'Bəzi tablarda xəta var!', type: 'error' });
                    return;
                }

                showToast({ label: 'Uğurla yaradıldı!', type: 'success' });

                resetForm();
                setDirtyTabs(new Set());

                if (shouldNavigate) navigate('/teserrufatemeliyyatlari_Esas');
                return;
            }

            if (!dirtyTabs.size) {
                showToast({ label: 'Heç bir dəyişiklik edilməyib', type: 'info' });
                if (shouldNavigate) navigate('/teserrufatemeliyyatlari_Esas');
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

            if (shouldNavigate) navigate('/teserrufatemeliyyatlari_Esas');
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
            case 'teserrufatemeliyyatlari_Esas': return <Teserrufatemeliyyatlari_EsasTab ref={tabRefs.teserrufatemeliyyatlari_Esas} {...props('teserrufatemeliyyatlari_Esas')} />;
        }

    };

    return (
        <>
            <HeaderPanel label={`Təsərrüfat əməliyyatları`} />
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