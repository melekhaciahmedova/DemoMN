import React, { useEffect, useRef, useState } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router';

import styles from '@/app/main.module.css';

import { useEnterpriseDraftStore } from '@/services/config/draft-store';
import { APP_URLS } from '@/services/config/url.config';

import { useTabStore } from '@/features/_settings/layout/header-tab/store/tabStore';

import ActionPanel from '@/ui/action-panel';
import S_FormTab from '@/ui/form-tab';
import { HeaderPanel } from '@/ui/header-panel';
import { showToast } from '@/ui/toast/showToast';

import { departmentService } from '../../services/Department.service';
import { departmentDetailService } from '../../services/DepartmentDetail.service';
import { TabRef } from '../../types/tab-ref';
import AccountingTab from './tabs/accounting';
import AddressesTab from './tabs/adresses';
import GeneralTab from './tabs/general';
import PayrollTab from './tabs/payroll';
import PrintSettingsTab from './tabs/print-settings';
import RegistrationTab from './tabs/registration';
import SubordinateTab from './tabs/subordinate';
import { outerTabs } from './tabs/tabs';

const Detail_Page = () => {
    const { id } = useParams();
    const isEditMode = id !== undefined && id !== 'create';
    const [searchParams, setSearchParams] = useSearchParams();

    const navigate = useNavigate();
    const { addTab } = useTabStore();
    const { drafts, setDraft } = useEnterpriseDraftStore();

    const tabFromQuery = searchParams.get('tab') ?? outerTabs[0].key;
    const [activeTab, setActiveTab] = useState(tabFromQuery);
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState<Record<string, string[]>>({});
    const [departmentDetailId, setDepartmentDetailId] = useState<string | null>(null);
    const [notificationKeys, setNotificationKeys] = useState<string[]>([]);

    const [tabStates, setTabStates] = useState<Record<string, any>>({
        general: {
            number: '',
            code: '',
            type: null,
            subordinateEnterprise: '',
            mainEnterprise: '',
            shortname: '',
            full: '',
            work: '',
            forDocuments: '',
            sequence: '',
            voen: '',
            prefix: '',
            xiName: '',
            xnkCode: '',
            mainCreditOrder: '',
            mainCreditOrder2: '',
            registrationDate: '',
            fullname: '',
        },
        departmentDetail: {},
        relatedDepartments: [],
    });

    const [dirtyTabs, setDirtyTabs] = useState<Set<string>>(new Set());
    const tabRefs: Record<string, React.RefObject<TabRef>> = {
        general: useRef<TabRef>(null),
        relatedDepartments: useRef<TabRef>(null),
        departmentDetail: useRef<TabRef>(null),
        registration: useRef<TabRef>(null),
        payroll: useRef<TabRef>(null),
        print: useRef<TabRef>(null),
        accounting: useRef<TabRef>(null),
    };

    const updateTabState = (tab: string, values: any) => {
        setTabStates((prev) => ({ ...prev, [tab]: values }));
        setDirtyTabs((prev) => new Set(prev).add(tab));
    };

    const handleTabChange = (key: string) => {
        setActiveTab(key);
        setSearchParams({ tab: key });
    };

    useEffect(() => {
        const tab = searchParams.get('tab');
        if (tab && tab !== activeTab) setActiveTab(tab);
    }, [searchParams]);

    useEffect(() => {
        if (!id) return;
        if (drafts[id]) {
            setTabStates(drafts[id]);
            return;
        }

        departmentService.getById(id).then((data) => {
            const extractedData = data.data || data;
            const formattedState = {
                general: {
                    number: extractedData.number || extractedData.Number || '',
                    code: extractedData.code || extractedData.Code || '',
                    type: extractedData.type || extractedData.Type || null,
                    subordinateEnterprise:
                        extractedData.subordinateEnterprise || extractedData.SubordinateEnterprise || '',
                    mainEnterprise: extractedData.mainEnterprise || extractedData.MainEnterprise || '',
                    short: extractedData.short || extractedData.Short || '',
                    full: extractedData.full || extractedData.Full || '',
                    work: extractedData.work || extractedData.Work || '',
                    forDocuments: extractedData.forDocuments || extractedData.ForDocuments || '',
                    sequence: extractedData.sequence || extractedData.Sequence || '',
                    voen: extractedData.voen || extractedData.Voen || '',
                    prefix: extractedData.prefix || extractedData.Prefix || '',
                    xiName: extractedData.xiName || extractedData.XiName || '',
                    xnkCode: extractedData.xnkCode || extractedData.XnkCode || '',
                    mainCreditOrder: extractedData.mainCreditOrder || extractedData.MainCreditOrder || '',
                    mainCreditOrder2: extractedData.mainCreditOrder2 || extractedData.MainCreditOrder2 || '',
                    registrationDate: extractedData.registrationDate || extractedData.RegistrationDate || '',
                },
                adresses: {
                    legalAddress: extractedData.legalAddress || '',
                    actualAddress: extractedData.actualAddress || '',
                    phone: extractedData.phone || '',
                    fax: extractedData.fax || '',
                    email: extractedData.email || '',
                    postalAddress: extractedData.postalAddress || '',
                    other: extractedData.other || '',
                },
                subordinate: extractedData.subordinate ?? {},
                registration: extractedData.registration ?? {},
                payroll: extractedData.payroll ?? {},
                print: extractedData.print ?? {},
                accounting: extractedData.accounting ?? {},
            };

            setTabStates(formattedState);
            setDraft(id, formattedState);
        });
    }, [id]);

    useEffect(() => {
        if (!id) return;
        setDraft(id, tabStates);
    }, [tabStates]);

    useEffect(() => {
        if (id) {
            addTab({
                id: `enterprise-detail-${id}`,
                label: `departament ${id}`,
                path: APP_URLS.departament.edit(id),
            });
        }
    }, [id]);

    const handleWrite = async () => {
        try {
            setLoading(true);
            setErrors({});
            setNotificationKeys([]);

            if (!isEditMode) {
                if (!dirtyTabs.has('general')) {
                    showToast({
                        label: 'Əvvəlcə General məlumatları doldurun',
                        type: 'warning',
                    });
                    return;
                }

                let newId: string;

                try {
                    const generalRes = await departmentService.create(tabStates.general);
                    newId = generalRes.data?.id || generalRes.id;
                    console.log('deyisir3');
                } catch (error) {
                    console.error('General create error:', error);
                    setNotificationKeys(['general']);

                    return;
                }
                if (!newId) {
                    throw new Error('Department ID alınmadı');
                }

                navigate(`/departament/${newId}`);
                setDirtyTabs((prev) => {
                    const next = new Set(prev);
                    next.delete('general');
                    return next;
                });

                const requests = [...dirtyTabs]
                    .filter((tab) => tab !== 'general')
                    .map((tab) => {
                        const data = tabStates[tab];

                        switch (tab) {
                            case 'departmentDetail': {
                                const { usersTable, ...rest } = data;
                                console.log(usersTable, rest, 'usersTable');

                                return {
                                    tab,
                                    promise: (async () => {
                                        let currentDepartmentId: string;

                                        const hasOtherData = Object.keys(rest).length > 0;
                                        console.log('deyisir2');

                                        const res = hasOtherData
                                            ? await (departmentDetailId
                                                  ? departmentDetailService.update(departmentDetailId, rest)
                                                  : departmentDetailService.create({ ...rest, departmentId: id }))
                                            : null;
                                        console.log('res2', res);

                                        // departmentId seçimi
                                        currentDepartmentId = hasOtherData ? res?.id || departmentDetailId || id : id;

                                        // 2️⃣ Table varsa, hər row üçün ayrı request
                                        if (usersTable && usersTable.rows?.length) {
                                            for (const row of usersTable.rows) {
                                                const formattedRow: Record<string, any> = {};

                                                usersTable.columns.forEach((col: any) => {
                                                    if (row[col.id]?.value !== undefined) {
                                                        formattedRow[col.id] = row[col.id].value;
                                                    }
                                                });

                                                // departmentId əlavə et
                                                formattedRow.departmentId = currentDepartmentId;

                                                // hər row üçün ayrı POST request
                                                await departmentService.postTable('usersTable', formattedRow);
                                            }
                                        }

                                        return res;
                                    })(),
                                };
                            }
                            default:
                                return null;
                        }
                    })
                    .filter(Boolean) as { tab: string; promise: Promise<any> }[];

                if (requests.length > 0) {
                    const results = await Promise.allSettled(requests.map((r) => r.promise));

                    const errorTabs = results
                        .map((r, i) => (r.status === 'rejected' ? requests[i].tab : null))
                        .filter(Boolean) as string[];

                    if (errorTabs.length) {
                        setNotificationKeys(errorTabs);
                        showToast({
                            label: 'Bəzi tablarda xəta var!',
                            type: 'error',
                        });
                        return;
                    }
                }

                showToast({ label: 'Uğurla yaradıldı!', type: 'success' });
                setDirtyTabs(new Set());
                navigate('/departament');
                return;
            }

            const requests = [...dirtyTabs]
                .map((tab) => {
                    const data = tabStates[tab];
                    switch (tab) {
                        case 'general':
                            return { tab, promise: departmentService.update(id!, data) };
                        case 'departmentDetail': {
                            const { usersTable, ...rest } = data;
                            return {
                                tab,
                                promise: (async () => {
                                    // 1️⃣ Əvvəl departmentDetail update / create
                                    console.log('deyisir');
                                    const res = departmentDetailId
                                        ? await departmentDetailService.update(departmentDetailId, rest)
                                        : await departmentDetailService.create({ ...rest, departmentId: id });
                                    console.log('res', res);

                                    // departmentId seçimi
                                    const currentDepartmentId = res?.id || departmentDetailId || id;

                                    // 2️⃣ Table varsa, hər row üçün ayrıca request
                                    if (usersTable && usersTable.rows?.length) {
                                        for (const row of usersTable.rows) {
                                            const formattedRow: Record<string, any> = {};

                                            // columns array-ından hər column-un id-sini götür və row içindən value al
                                            usersTable.columns.forEach((col: any) => {
                                                if (row[col.id]?.value !== undefined) {
                                                    formattedRow[col.id] = row[col.id].value;
                                                }
                                            });

                                            // departmentId əlavə et
                                            formattedRow.departmentId = currentDepartmentId;

                                            // hər row üçün ayrı POST request
                                            await departmentService.postTable('usersTable', formattedRow);
                                        }
                                    }

                                    return res;
                                })(),
                            };
                        }
                        default:
                            return null;
                    }
                })
                .filter(Boolean) as { tab: string; promise: Promise<any> }[];
            if (requests.length === 0) {
                showToast({ label: 'Heç bir dəyişiklik edilməyib', type: 'info' });
                navigate(`/departament`);
                return;
            }
            const results = await Promise.allSettled(requests.map((r) => r.promise));
            const errorTabs: string[] = [];
            results.forEach((res, index) => {
                if (res.status === 'rejected') {
                    errorTabs.push(requests[index].tab);
                }
            });
            if (errorTabs.length) {
                setNotificationKeys(errorTabs);
                showToast({ label: 'Bəzi tablarda xəta var!', type: 'error' });
                return;
            }
            showToast({ label: 'Uğurla yadda saxlanıldı!', type: 'success' });
            navigate('/departament');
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
            case 'general':
                return <GeneralTab ref={tabRefs.general} {...props('general')} />;
            case 'relatedDepartments':
                return <SubordinateTab ref={tabRefs.relatedDepartments} {...props('relatedDepartments')} />;
            case 'departmentDetail':
                return <AddressesTab ref={tabRefs.departmentDetail} {...props('departmentDetail')} />;
            case 'registration':
                return <RegistrationTab />;
            case 'payroll':
                return <PayrollTab />;
            case 'print':
                return <PrintSettingsTab />;
            case 'accounting':
                return <AccountingTab ref={tabRefs.accounting} {...props('accounting')} />;
        }
    };

    return (
        <>
            <HeaderPanel label={`Müəssisə ${id}`} />
            <ActionPanel
                rows={[
                    {
                        write: true,
                        confirmAndClose: true,
                        history: true,
                        files: true,
                        reports: true,
                        print: true,
                        type: 'document',
                        onConfirmAndClose: handleWrite,
                    },
                ]}
            />
            <section className={styles.main}>
                <S_FormTab tabs={outerTabs} active={activeTab} onChange={handleTabChange} />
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
