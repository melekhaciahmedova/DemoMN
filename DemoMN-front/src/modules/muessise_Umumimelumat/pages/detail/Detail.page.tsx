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
import Muessise_TabelimuessiselerTab from './tabs/muessise_Tabelimuessiseler';
import Muessise_UmumimelumatTab from './tabs/muessise_Umumimelumat';
import { muessise_TabelimuessiselerService } from '../../services/Muessise_Tabelimuessiseler.service';
import { muessise_UmumimelumatService } from '../../services/Muessise_Umumimelumat.service';



const Detail_Page = () => {
    const { id } = useParams();
    const isEditMode = id !== undefined && id !== 'create';
    const [searchParams, setSearchParams] = useSearchParams();

    const tabFromQuery = searchParams.get('tab') ?? outerTabs[0].key;
    const [activeTab, setActiveTab] = useState(tabFromQuery);
    const [loading, setLoading] = useState(false);

    
    const [notificationKeys, setNotificationKeys] = useState<string[]>([]);

    const [tabStates, setTabStates] = useState<Record<string, any>>({
        muessise_Umumimelumat: {
            nomre: '',
            kod: '',
            basmuessise: '',
            novId: '',
            textBox: '',
            fizikisexs: '',
            adlari_Adi: '',
            adlari_Qisaadi: '',
            adlari_Tamadi: '',
            adlari_Isadi: '',
            adlari_Ardicilliq: '',
            adlari_Serh: '',
            vOEN: '',
            prefiks: '',
            xIUXOninadi: '',
            xNKninadi: '',
            baskreditserencamcisininadi: '',
            baskreditserencamcisinininzibatikodu: '',
            qeydiyyattarixi: '',
            xNKninkodu: '',
        },

        muessise_Tabelimuessiseler: {
  muessise_TabelimuessiselerRows: [],
},

    });

    const [dirtyTabs, setDirtyTabs] = useState<Set<string>>(new Set());
    const navigate = useNavigate();

    const tabRefs: Record<string, React.RefObject<TabRef>> = {
	muessise_Umumimelumat: useRef<TabRef>(null),
	muessise_Tabelimuessiseler: useRef<TabRef>(null),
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
            muessise_UmumimelumatService.getById(id).then(data => {
                const extractedData = data.data || data;



                setTabStates({
                    muessise_Umumimelumat: {
                        nomre: extractedData.nomre || data.Nomre || '',
                        kod: extractedData.kod || data.Kod || '',
                        basmuessise: extractedData.basmuessise || data.Basmuessise || '',
                        novId: extractedData.novId || data.NovId || null,
                        textBox: extractedData.textBox || data.TextBox || '',
                        fizikisexs: extractedData.fizikisexs || data.Fizikisexs || '',
                        adlari_Adi: extractedData.adlari_Adi || data.Adlari_Adi || '',
                        adlari_Qisaadi: extractedData.adlari_Qisaadi || data.Adlari_Qisaadi || '',
                        adlari_Tamadi: extractedData.adlari_Tamadi || data.Adlari_Tamadi || '',
                        adlari_Isadi: extractedData.adlari_Isadi || data.Adlari_Isadi || '',
                        adlari_Ardicilliq: extractedData.adlari_Ardicilliq || data.Adlari_Ardicilliq || '',
                        adlari_Serh: extractedData.adlari_Serh || data.Adlari_Serh || '',
                        vOEN: extractedData.vOEN || data.VOEN || '',
                        prefiks: extractedData.prefiks || data.Prefiks || '',
                        xIUXOninadi: extractedData.xIUXOninadi || data.XIUXOninadi || '',
                        xNKninadi: extractedData.xNKninadi || data.XNKninadi || '',
                        baskreditserencamcisininadi: extractedData.baskreditserencamcisininadi || data.Baskreditserencamcisininadi || '',
                        baskreditserencamcisinininzibatikodu: extractedData.baskreditserencamcisinininzibatikodu || data.Baskreditserencamcisinininzibatikodu || '',
                        qeydiyyattarixi: extractedData.qeydiyyattarixi || data.Qeydiyyattarixi || '',
                        xNKninkodu: extractedData.xNKninkodu || data.XNKninkodu || '',
                    },

                    muessise_Tabelimuessiseler: {
                        ...(extractedData.muessise_Tabelimuessiseler || {}),
                        muessise_TabelimuessiselerRows: extractedData.muessise_Tabelimuessiseler?.muessise_Tabelimuessiseler || [],
                    },

                });
            });
        }
    }, [id]);


    const handleMuessise_Tabelimuessiseler = (data: any[], muessise_UmumimelumatId: string) => {
        const rows = data.muessise_TabelimuessiselerRows;

        const itemsToAdd = rows.filter((r: any) => r.addedRows && !r.deletedRows);
        const itemsToUpdate = rows.filter((r: any) => r.updatedRows && !r.deletedRows);
        const itemsToDelete = rows.filter((r: any) => r.deletedRows);

        const promises: Promise<any>[] = [];

        if (itemsToAdd?.length) {
            promises.push(
                muessise_TabelimuessiselerService.bulkCreate(
                    itemsToAdd.map((r: any) => ({
                        tabelimuessiselerinadi: r.Tabelimuessiselerinadi,
                        vOEN: r.VOEN,
                        kodu: r.Kodu,
                        ardicilliq: r.Ardicilliq,
                        serh: r.Serh,
                        muessise_UmumimelumatId
                    }))
                )
            );
        }

        if (itemsToUpdate?.length) {
            promises.push(
                muessise_TabelimuessiselerService.bulkUpdate(
                    itemsToUpdate.map((r: any) => ({
                        id: r.id,
                        tabelimuessiselerinadi: r.Tabelimuessiselerinadi,
                        vOEN: r.VOEN,
                        kodu: r.Kodu,
                        ardicilliq: r.Ardicilliq,
                        serh: r.Serh,
                        muessise_UmumimelumatId
                    }))
                )
            );
        }

        if (itemsToDelete.length) {
            promises.push(
                muessise_TabelimuessiselerService.bulkDelete(
                    itemsToDelete.map((r: any) => r.id)
                )
            );
        }

        return Promise.all(promises);
    };



    const executeTabRequests = async (tabs: string[], parentId: string) => {
        const requests = tabs.map(tab => {
            const data = useNormalize(tabStates[tab]);

            switch (tab) {
                case 'muessise_Umumimelumat':
                    return { tab, promise: muessise_UmumimelumatService.update(parentId, data) };
                case 'muessise_Tabelimuessiseler':
                    return { tab, promise: handleMuessise_Tabelimuessiseler(data, parentId) };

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

    const createMuessise_Umumimelumat = async () => {
        try {
            const res = await muessise_UmumimelumatService.create(
                useNormalize(tabStates.muessise_Umumimelumat)
            );

            return res.data?.id || res.id;
        } catch (err: any) {
            setNotificationKeys(['muessise_Umumimelumat']);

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
                if (!dirtyTabs.has('muessise_Umumimelumat')) {
                    showToast({
                        label: 'Əvvəlcə muessise_Umumimelumat məlumatları doldurun',
                        type: 'warning',
                    });
                    return;
                }

                const newId = await createMuessise_Umumimelumat();

                if (!newId) throw new Error('muessise_Umumimelumat ID alınmadı');

                setDirtyTabs(prev => {
                    const next = new Set(prev);
                    next.delete('muessise_Umumimelumat');
                    return next;
                });

                const otherTabs = [...dirtyTabs].filter(t => t !== 'muessise_Umumimelumat');
                const errorTabs = await executeTabRequests(otherTabs, newId);

                if (errorTabs.length) {
                    setNotificationKeys(errorTabs);
                    showToast({ label: 'Bəzi tablarda xəta var!', type: 'error' });
                    return;
                }

                showToast({ label: 'Uğurla yaradıldı!', type: 'success' });

                resetForm();
                setDirtyTabs(new Set());

                if (shouldNavigate) navigate('/muessise_Umumimelumat');
                return;
            }

            if (!dirtyTabs.size) {
                showToast({ label: 'Heç bir dəyişiklik edilməyib', type: 'info' });
                if (shouldNavigate) navigate('/muessise_Umumimelumat');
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

            if (shouldNavigate) navigate('/muessise_Umumimelumat');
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
            case 'muessise_Umumimelumat': return <Muessise_UmumimelumatTab ref={tabRefs.muessise_Umumimelumat} {...props('muessise_Umumimelumat')} />;
            case 'muessise_Tabelimuessiseler': return <Muessise_TabelimuessiselerTab ref={tabRefs.muessise_Tabelimuessiseler} {...props('muessise_Tabelimuessiseler')} />;
        }

    };

    return (
        <>
            <HeaderPanel label={`Müəssisə`} />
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