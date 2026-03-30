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
import Valyutalar_EsasTab from './tabs/valyutalar_Esas';
import { valyutalar_EsasService } from '../../services/Valyutalar_Esas.service';

import { valyutamezenneleriService } from '../../services/Valyutamezenneleri.service';


const Detail_Page = () => {
    const { id } = useParams();
    const isEditMode = id !== undefined && id !== 'create';
    const [searchParams, setSearchParams] = useSearchParams();

    const tabFromQuery = searchParams.get('tab') ?? outerTabs[0].key;
    const [activeTab, setActiveTab] = useState(tabFromQuery);
    const [loading, setLoading] = useState(false);

    
    const [notificationKeys, setNotificationKeys] = useState<string[]>([]);

    const [tabStates, setTabStates] = useState<Record<string, any>>({
        valyutalar_Esas: {
            valyutaninadi: '',
            reqemsalkod: '',
            simvolkodu: '',
            eliledaxiledilir: '',
            internetdenyuklenir: '',
            basqavalyutaninmezennesiilebaglidir: '',
            dusturuzrehesablanir: '',
            elaveedilmismebleg: '',
            cinsId: '',
            bir: '',
            bes: '',
            iki: '',
            bir_: '',
            cinsId: '',
            iki_: '',
            bes_: '',
            kesrDereceSayiId: '',
            mebleginsozleyazilmamisali_Mebleg: '',
            mebleginsozleyazilmamisali_Mebleginyazilisi: '',
            textBox: '',
            textBox1: '',
        },


    });

    const [dirtyTabs, setDirtyTabs] = useState<Set<string>>(new Set());
    const navigate = useNavigate();

    const tabRefs: Record<string, React.RefObject<TabRef>> = {
	valyutalar_Esas: useRef<TabRef>(null),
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
            valyutalar_EsasService.getById(id).then(data => {
                const extractedData = data.data || data;



                setTabStates({
                    valyutalar_Esas: {
                        valyutaninadi: extractedData.valyutaninadi || data.Valyutaninadi || '',
                        reqemsalkod: extractedData.reqemsalkod || data.Reqemsalkod || '',
                        simvolkodu: extractedData.simvolkodu || data.Simvolkodu || '',
                        eliledaxiledilir: extractedData.eliledaxiledilir || data.Eliledaxiledilir || '',
                        internetdenyuklenir: extractedData.internetdenyuklenir || data.Internetdenyuklenir || '',
                        basqavalyutaninmezennesiilebaglidir: extractedData.basqavalyutaninmezennesiilebaglidir || data.Basqavalyutaninmezennesiilebaglidir || '',
                        dusturuzrehesablanir: extractedData.dusturuzrehesablanir || data.Dusturuzrehesablanir || '',
                        elaveedilmismebleg: extractedData.elaveedilmismebleg || data.Elaveedilmismebleg || '',
                        cinsId: extractedData.cinsId || data.CinsId || null,
                        bir: extractedData.bir || data.Bir || '',
                        bes: extractedData.bes || data.Bes || '',
                        iki: extractedData.iki || data.Iki || '',
                        bir_: extractedData.bir_ || data.Bir_ || '',
                        cinsId: extractedData.cinsId || data.CinsId || null,
                        iki_: extractedData.iki_ || data.Iki_ || '',
                        bes_: extractedData.bes_ || data.Bes_ || '',
                        kesrDereceSayiId: extractedData.kesrDereceSayiId || data.KesrDereceSayiId || null,
                        mebleginsozleyazilmamisali_Mebleg: extractedData.mebleginsozleyazilmamisali_Mebleg || data.Mebleginsozleyazilmamisali_Mebleg || '',
                        mebleginsozleyazilmamisali_Mebleginyazilisi: extractedData.mebleginsozleyazilmamisali_Mebleginyazilisi || data.Mebleginsozleyazilmamisali_Mebleginyazilisi || '',
                        textBox: extractedData.textBox || data.TextBox || '',
                        textBox1: extractedData.textBox1 || data.TextBox1 || '',
                    },


                });
            });
        }
    }, [id]);



    const executeTabRequests = async (tabs: string[], parentId: string) => {
        const requests = tabs.map(tab => {
            const data = useNormalize(tabStates[tab]);

            switch (tab) {
case 'valyutalar_Esas': {
                    const { valyutamezenneleriRows = [], ...rest } = data;

                    const promise = (async () => {
                        // parent update
                        await valyutalar_EsasService.update(parentId, rest);


                        // valyutamezenneleri bulk operations
                        const valyutamezenneleriToAdd = valyutamezenneleriRows.filter((r: any) => r.addedRows && !r.deletedRows);
                        const valyutamezenneleriToUpdate = valyutamezenneleriRows.filter((r: any) => r.updatedRows && !r.deletedRows);
                        const valyutamezenneleriToDelete = valyutamezenneleriRows.filter((r: any) => r.deletedRows);


                        const bulkOps: Promise<any>[] = [];

                        if (valyutamezenneleriToAdd.length) {
                            bulkOps.push(
                                valyutamezenneleriService.bulkCreate(
                                    valyutamezenneleriToAdd.map((r: any) => ({
                            mezennenintarixi: r.Mezennenintarixi,
                            valyuta: r.Valyuta,
                            mezenne: r.Mezenne,
                            tambolunme: r.Tambolunme,

                                        valyutalar_EsasId: parentId
                                    }))
                                )
                            );
                        }

                        if (valyutamezenneleriToUpdate.length) {
                            bulkOps.push(
                                valyutamezenneleriService.bulkUpdate(
                                    valyutamezenneleriToUpdate.map((r: any) => ({
                                        id: r.id,
                            mezennenintarixi: r.Mezennenintarixi,
                            valyuta: r.Valyuta,
                            mezenne: r.Mezenne,
                            tambolunme: r.Tambolunme,

                                        valyutalar_EsasId: parentId
                                    }))
                                )
                            );
                        }

                        if (valyutamezenneleriToDelete.length) {
                            bulkOps.push(
                                valyutamezenneleriService.bulkDelete(
                                    valyutamezenneleriToDelete.map((r: any) => r.id)
                                )
                            );
                        }


                        if (bulkOps.length) {
                            await Promise.all(bulkOps);
                        }
                    })();

                    return { tab, promise };
                }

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

const createValyutalar_Esas = async () => {
        try {
            const { valyutamezenneleriRows = [], ...rest } = tabStates.valyutalar_Esas;

            const res = await valyutalar_EsasService.create(
                useNormalize(rest)
            );

            const newId = res.data?.id || res.id;


                        // valyutamezenneleri bulk operations
                        const valyutamezenneleriToAdd = valyutamezenneleriRows.filter((r: any) => r.addedRows && !r.deletedRows);
                        const valyutamezenneleriToUpdate = valyutamezenneleriRows.filter((r: any) => r.updatedRows && !r.deletedRows);
                        const valyutamezenneleriToDelete = valyutamezenneleriRows.filter((r: any) => r.deletedRows);


            const bulkOps: Promise<any>[] = [];

                        if (valyutamezenneleriToAdd.length) {
                            bulkOps.push(
                                valyutamezenneleriService.bulkCreate(
                                    valyutamezenneleriToAdd.map((r: any) => ({
                            mezennenintarixi: r.Mezennenintarixi,
                            valyuta: r.Valyuta,
                            mezenne: r.Mezenne,
                            tambolunme: r.Tambolunme,

                                        valyutalar_EsasId: newId
                                    }))
                                )
                            );
                        }

                        if (valyutamezenneleriToUpdate.length) {
                            bulkOps.push(
                                valyutamezenneleriService.bulkUpdate(
                                    valyutamezenneleriToUpdate.map((r: any) => ({
                                        id: r.id,
                            mezennenintarixi: r.Mezennenintarixi,
                            valyuta: r.Valyuta,
                            mezenne: r.Mezenne,
                            tambolunme: r.Tambolunme,

                                        valyutalar_EsasId: newId
                                    }))
                                )
                            );
                        }

                        if (valyutamezenneleriToDelete.length) {
                            bulkOps.push(
                                valyutamezenneleriService.bulkDelete(
                                    valyutamezenneleriToDelete.map((r: any) => r.id)
                                )
                            );
                        }


            if (bulkOps.length) {
                await Promise.all(bulkOps); // 🔥 BU ÇOX VACİBDİR
            }

            return newId;
        } catch (err: any) {
            setNotificationKeys(['valyutalar_Esas']);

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
                if (!dirtyTabs.has('valyutalar_Esas')) {
                    showToast({
                        label: 'Əvvəlcə valyutalar_Esas məlumatları doldurun',
                        type: 'warning',
                    });
                    return;
                }

                const newId = await createValyutalar_Esas();

                if (!newId) throw new Error('valyutalar_Esas ID alınmadı');

                setDirtyTabs(prev => {
                    const next = new Set(prev);
                    next.delete('valyutalar_Esas');
                    return next;
                });

                const otherTabs = [...dirtyTabs].filter(t => t !== 'valyutalar_Esas');
                const errorTabs = await executeTabRequests(otherTabs, newId);

                if (errorTabs.length) {
                    setNotificationKeys(errorTabs);
                    showToast({ label: 'Bəzi tablarda xəta var!', type: 'error' });
                    return;
                }

                showToast({ label: 'Uğurla yaradıldı!', type: 'success' });

                resetForm();
                setDirtyTabs(new Set());

                if (shouldNavigate) navigate('/valyutalar_Esas');
                return;
            }

            if (!dirtyTabs.size) {
                showToast({ label: 'Heç bir dəyişiklik edilməyib', type: 'info' });
                if (shouldNavigate) navigate('/valyutalar_Esas');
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

            if (shouldNavigate) navigate('/valyutalar_Esas');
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
            case 'valyutalar_Esas': return <Valyutalar_EsasTab ref={tabRefs.valyutalar_Esas} {...props('valyutalar_Esas')} />;
        }

    };

    return (
        <>
            <HeaderPanel label={``} />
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