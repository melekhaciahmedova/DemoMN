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
import Catalog69c965fb035ef67479d606ca_EsasTab from './tabs/catalog69c965fb035ef67479d606ca_Esas';
import { catalog69c965fb035ef67479d606ca_EsasService } from '../../services/Catalog69c965fb035ef67479d606ca_Esas.service';



const Detail_Page = () => {
    const { id } = useParams();
    const isEditMode = id !== undefined && id !== 'create';
    const [searchParams, setSearchParams] = useSearchParams();

    const tabFromQuery = searchParams.get('tab') ?? outerTabs[0].key;
    const [activeTab, setActiveTab] = useState(tabFromQuery);
    const [loading, setLoading] = useState(false);

    
    const [notificationKeys, setNotificationKeys] = useState<string[]>([]);

    const [tabStates, setTabStates] = useState<Record<string, any>>({
        catalog69c965fb035ef67479d606ca_Esas: {
            adi: '',
            kod: '',
            fealiyyetNovuId: '',
            teskilatiHuquqiFormalarId: '',
            muessisesertigelirevahidvergiSGVVodeyicisidir: '',
            fealiyyetNovuId: '',
            gelirvergisiuzrehesablamarinucotMUE1802tetbiqolunur: '',
            muhasibatucotundadovrilik: '',
            dovrilikId: '',
            vergiucotundadovrilik: '',
            vegiUcotundaDovrilikId: '',
            ferqlerNovuId: '',
            muhasibatucotundahesablamausulu: '',
            muhasibatUcotundaHesablamaUsuluId: '',
            herayyenidenhesabla: '',
            vergiucotundanormativusul: '',
            eOFdanillikayirmafaizleri: '',
            ilerzindeayirmalarinensonmebleg: '',
            muessiseninemekdaslariuzredetallasdirlmaileemeyinodenisxercleri: '',
            hesab538vastesileborcunqarsiliqlizacotu: '',
            numberBox: '',
            numberBox1: '',
        },


    });

    const [dirtyTabs, setDirtyTabs] = useState<Set<string>>(new Set());
    const navigate = useNavigate();

    const tabRefs: Record<string, React.RefObject<TabRef>> = {
	catalog69c965fb035ef67479d606ca_Esas: useRef<TabRef>(null),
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
            catalog69c965fb035ef67479d606ca_EsasService.getById(id).then(data => {
                const extractedData = data.data || data;



                setTabStates({
                    catalog69c965fb035ef67479d606ca_Esas: {
                        adi: extractedData.adi || data.Adi || '',
                        kod: extractedData.kod || data.Kod || '',
                        fealiyyetNovuId: extractedData.fealiyyetNovuId || data.FealiyyetNovuId || null,
                        teskilatiHuquqiFormalarId: extractedData.teskilatiHuquqiFormalarId || data.TeskilatiHuquqiFormalarId || null,
                        muessisesertigelirevahidvergiSGVVodeyicisidir: extractedData.muessisesertigelirevahidvergiSGVVodeyicisidir || data.MuessisesertigelirevahidvergiSGVVodeyicisidir || '',
                        fealiyyetNovuId: extractedData.fealiyyetNovuId || data.FealiyyetNovuId || null,
                        gelirvergisiuzrehesablamarinucotMUE1802tetbiqolunur: extractedData.gelirvergisiuzrehesablamarinucotMUE1802tetbiqolunur || data.GelirvergisiuzrehesablamarinucotMUE1802tetbiqolunur || '',
                        muhasibatucotundadovrilik: extractedData.muhasibatucotundadovrilik || data.Muhasibatucotundadovrilik || '',
                        dovrilikId: extractedData.dovrilikId || data.DovrilikId || null,
                        vergiucotundadovrilik: extractedData.vergiucotundadovrilik || data.Vergiucotundadovrilik || '',
                        vegiUcotundaDovrilikId: extractedData.vegiUcotundaDovrilikId || data.VegiUcotundaDovrilikId || null,
                        ferqlerNovuId: extractedData.ferqlerNovuId || data.FerqlerNovuId || null,
                        muhasibatucotundahesablamausulu: extractedData.muhasibatucotundahesablamausulu || data.Muhasibatucotundahesablamausulu || '',
                        muhasibatUcotundaHesablamaUsuluId: extractedData.muhasibatUcotundaHesablamaUsuluId || data.MuhasibatUcotundaHesablamaUsuluId || null,
                        herayyenidenhesabla: extractedData.herayyenidenhesabla || data.Herayyenidenhesabla || '',
                        vergiucotundanormativusul: extractedData.vergiucotundanormativusul || data.Vergiucotundanormativusul || '',
                        eOFdanillikayirmafaizleri: extractedData.eOFdanillikayirmafaizleri || data.EOFdanillikayirmafaizleri || '',
                        ilerzindeayirmalarinensonmebleg: extractedData.ilerzindeayirmalarinensonmebleg || data.Ilerzindeayirmalarinensonmebleg || '',
                        muessiseninemekdaslariuzredetallasdirlmaileemeyinodenisxercleri: extractedData.muessiseninemekdaslariuzredetallasdirlmaileemeyinodenisxercleri || data.Muessiseninemekdaslariuzredetallasdirlmaileemeyinodenisxercleri || '',
                        hesab538vastesileborcunqarsiliqlizacotu: extractedData.hesab538vastesileborcunqarsiliqlizacotu || data.Hesab538vastesileborcunqarsiliqlizacotu || '',
                        numberBox: extractedData.numberBox || data.NumberBox || '',
                        numberBox1: extractedData.numberBox1 || data.NumberBox1 || '',
                    },


                });
            });
        }
    }, [id]);



    const executeTabRequests = async (tabs: string[], parentId: string) => {
        const requests = tabs.map(tab => {
            const data = useNormalize(tabStates[tab]);

            switch (tab) {
                case 'catalog69c965fb035ef67479d606ca_Esas':
                    return { tab, promise: catalog69c965fb035ef67479d606ca_EsasService.update(parentId, data) };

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

    const createCatalog69c965fb035ef67479d606ca_Esas = async () => {
        try {
            const res = await catalog69c965fb035ef67479d606ca_EsasService.create(
                useNormalize(tabStates.catalog69c965fb035ef67479d606ca_Esas)
            );

            return res.data?.id || res.id;
        } catch (err: any) {
            setNotificationKeys(['catalog69c965fb035ef67479d606ca_Esas']);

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
                if (!dirtyTabs.has('catalog69c965fb035ef67479d606ca_Esas')) {
                    showToast({
                        label: 'Əvvəlcə catalog69c965fb035ef67479d606ca_Esas məlumatları doldurun',
                        type: 'warning',
                    });
                    return;
                }

                const newId = await createCatalog69c965fb035ef67479d606ca_Esas();

                if (!newId) throw new Error('catalog69c965fb035ef67479d606ca_Esas ID alınmadı');

                setDirtyTabs(prev => {
                    const next = new Set(prev);
                    next.delete('catalog69c965fb035ef67479d606ca_Esas');
                    return next;
                });

                const otherTabs = [...dirtyTabs].filter(t => t !== 'catalog69c965fb035ef67479d606ca_Esas');
                const errorTabs = await executeTabRequests(otherTabs, newId);

                if (errorTabs.length) {
                    setNotificationKeys(errorTabs);
                    showToast({ label: 'Bəzi tablarda xəta var!', type: 'error' });
                    return;
                }

                showToast({ label: 'Uğurla yaradıldı!', type: 'success' });

                resetForm();
                setDirtyTabs(new Set());

                if (shouldNavigate) navigate('/catalog69c965fb035ef67479d606ca_Esas');
                return;
            }

            if (!dirtyTabs.size) {
                showToast({ label: 'Heç bir dəyişiklik edilməyib', type: 'info' });
                if (shouldNavigate) navigate('/catalog69c965fb035ef67479d606ca_Esas');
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

            if (shouldNavigate) navigate('/catalog69c965fb035ef67479d606ca_Esas');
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
            case 'catalog69c965fb035ef67479d606ca_Esas': return <Catalog69c965fb035ef67479d606ca_EsasTab ref={tabRefs.catalog69c965fb035ef67479d606ca_Esas} {...props('catalog69c965fb035ef67479d606ca_Esas')} />;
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