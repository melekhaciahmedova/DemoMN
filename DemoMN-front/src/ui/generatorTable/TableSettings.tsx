import React, { useState } from 'react';

import { IconClose } from './Icons';
import type { CellStyleConfig, FontWeight, TableConfig, TableSettingsModalProps, TextAlign } from './types';

type SettingsTab = 'general' | 'validation' | 'style';

const TABS: { id: SettingsTab; label: string }[] = [
    { id: 'general', label: 'Ümumi' },
    { id: 'validation', label: 'Validation' },
    { id: 'style', label: 'Stil' },
];

export const TableSettingsModal: React.FC<TableSettingsModalProps> = ({ config, onSave, onClose }) => {
    const [form, setForm] = useState<TableConfig>({ ...config });
    const [tab, setTab] = useState<SettingsTab>('general');

    const set = <K extends keyof TableConfig>(key: K, val: TableConfig[K]): void =>
        setForm((p) => ({ ...p, [key]: val }));

    const setHS = <K extends keyof CellStyleConfig>(key: K, val: CellStyleConfig[K]): void =>
        setForm((p) => ({ ...p, headerStyle: { ...p.headerStyle, [key]: val } }));

    const setBS = <K extends keyof CellStyleConfig>(key: K, val: CellStyleConfig[K]): void =>
        setForm((p) => ({ ...p, bodyStyle: { ...p.bodyStyle, [key]: val } }));

    return (
        <div className="modalOverlay" onMouseDown={onClose}>
            <div className="modalBox" style={{ maxWidth: 450 }} onMouseDown={(e) => e.stopPropagation()}>
                <div className="modalHeader">
                    <span className="modalTitle">Cədvəl parametrləri</span>
                    <button className="modalCloseBtn" onClick={onClose}>
                        <IconClose />
                    </button>
                </div>

                <div className="tabBar">
                    {TABS.map((t) => (
                        <button
                            key={t.id}
                            className={`tabBtn${tab === t.id ? ' active' : ''}`}
                            onClick={() => setTab(t.id)}
                        >
                            {t.label}
                        </button>
                    ))}
                </div>

                <hr className="modalDivider" />

                {tab === 'general' && (
                    <>
                        <div className="formGroup">
                            <label className="formLabel">Cədvəl başlığı</label>
                            <input
                                className="formInput"
                                value={form.title}
                                placeholder="Başlıq daxil edin"
                                onChange={(e) => set('title', e.target.value)}
                            />
                        </div>
                        <label className="formCheckLabel">
                            <input
                                type="checkbox"
                                checked={form.showTitle}
                                onChange={(e) => set('showTitle', e.target.checked)}
                            />
                            Başlığı göstər
                        </label>
                        <label className="formCheckLabel">
                            <input
                                type="checkbox"
                                checked={form.titleRequired}
                                onChange={(e) => set('titleRequired', e.target.checked)}
                            />
                            Məcburi işarəsi (*) göstər
                        </label>
                        <div className="formGroup">
                            <label className="formLabel">Maksimum hündürlük (px) — 0 = limitsiz</label>
                            <input
                                className="formInput"
                                type="number"
                                min={0}
                                value={form.maxHeight}
                                placeholder="300"
                                onChange={(e) => set('maxHeight', Number(e.target.value))}
                            />
                        </div>
                    </>
                )}

                {tab === 'validation' && (
                    <>
                        <div className="formRow">
                            <div className="formGroup">
                                <label className="formLabel">Min sətir sayı</label>
                                <input
                                    className="formInput"
                                    type="number"
                                    min={0}
                                    value={form.minRows}
                                    onChange={(e) => set('minRows', Number(e.target.value))}
                                />
                            </div>
                            <div className="formGroup">
                                <label className="formLabel">Max sətir sayı (0 = ∞)</label>
                                <input
                                    className="formInput"
                                    type="number"
                                    min={0}
                                    value={form.maxRows}
                                    onChange={(e) => set('maxRows', Number(e.target.value))}
                                />
                            </div>
                        </div>

                        <div className="formGroup">
                            <label className="formLabel">Sabit sətir sayı (fixed) — 0 = deyil</label>
                            <input
                                className="formInput"
                                type="number"
                                min={0}
                                value={form.fixedRows}
                                onChange={(e) => set('fixedRows', Number(e.target.value))}
                            />
                            <span className="formHint">Fixed aktiv olduqda "Sətir əlavə et" gizlənir.</span>
                        </div>

                        <label className="formCheckLabel">
                            <input
                                type="checkbox"
                                checked={form.rowDuplicationRestriction}
                                onChange={(e) => set('rowDuplicationRestriction', e.target.checked)}
                            />
                            Row duplication restriction
                        </label>
                        <span className="formHint" style={{ marginLeft: 23 }}>
                            Eyni məzmunlu sətirlərin əlavə edilməsini qadağan edir.
                        </span>
                    </>
                )}

                {tab === 'style' && (
                    <>
                        <div className="formSectionLabel">Header stili</div>
                        <div className="formRow">
                            <div className="formGroup">
                                <label className="formLabel">Fon rəngi</label>
                                <input
                                    type="color"
                                    className="formInput"
                                    style={{ padding: '2px 4px', height: 38 }}
                                    value={form.headerStyle.backgroundColor}
                                    onChange={(e) => setHS('backgroundColor', e.target.value)}
                                />
                            </div>
                            <div className="formGroup">
                                <label className="formLabel">Yazı rəngi</label>
                                <input
                                    type="color"
                                    className="formInput"
                                    style={{ padding: '2px 4px', height: 38 }}
                                    value={form.headerStyle.color}
                                    onChange={(e) => setHS('color', e.target.value)}
                                />
                            </div>
                        </div>
                        <div className="formRow">
                            <div className="formGroup">
                                <label className="formLabel">Hizalama</label>
                                <select
                                    className="formSelect"
                                    value={form.headerStyle.textAlign}
                                    onChange={(e) => setHS('textAlign', e.target.value as TextAlign)}
                                >
                                    <option value="left">Sol</option>
                                    <option value="center">Mərkəz</option>
                                    <option value="right">Sağ</option>
                                </select>
                            </div>
                            <div className="formGroup">
                                <label className="formLabel">Yazı qalınlığı</label>
                                <select
                                    className="formSelect"
                                    value={form.headerStyle.fontWeight}
                                    onChange={(e) => setHS('fontWeight', e.target.value as FontWeight)}
                                >
                                    <option value="400">Normal</option>
                                    <option value="500">Medium</option>
                                    <option value="600">Semi-bold</option>
                                    <option value="700">Bold</option>
                                </select>
                            </div>
                        </div>
                        <label className="formCheckLabel">
                            <input
                                type="checkbox"
                                checked={form.headerStyle.textWrap}
                                onChange={(e) => setHS('textWrap', e.target.checked)}
                            />
                            Mətn bükmə (text wrap)
                        </label>

                        <hr className="modalDivider" />
                        <div className="formSectionLabel">Body stili</div>
                        <div className="formRow">
                            <div className="formGroup">
                                <label className="formLabel">Fon rəngi</label>
                                <input
                                    type="color"
                                    className="formInput"
                                    style={{ padding: '2px 4px', height: 38 }}
                                    value={form.bodyStyle.backgroundColor}
                                    onChange={(e) => setBS('backgroundColor', e.target.value)}
                                />
                            </div>
                            <div className="formGroup">
                                <label className="formLabel">Yazı rəngi</label>
                                <input
                                    type="color"
                                    className="formInput"
                                    style={{ padding: '2px 4px', height: 38 }}
                                    value={form.bodyStyle.color}
                                    onChange={(e) => setBS('color', e.target.value)}
                                />
                            </div>
                        </div>
                        <div className="formRow">
                            <div className="formGroup">
                                <label className="formLabel">Hizalama</label>
                                <select
                                    className="formSelect"
                                    value={form.bodyStyle.textAlign}
                                    onChange={(e) => setBS('textAlign', e.target.value as TextAlign)}
                                >
                                    <option value="left">Sol</option>
                                    <option value="center">Mərkəz</option>
                                    <option value="right">Sağ</option>
                                </select>
                            </div>
                            <div className="formGroup">
                                <label className="formLabel">Yazı qalınlığı</label>
                                <select
                                    className="formSelect"
                                    value={form.bodyStyle.fontWeight}
                                    onChange={(e) => setBS('fontWeight', e.target.value as FontWeight)}
                                >
                                    <option value="400">Normal</option>
                                    <option value="500">Medium</option>
                                    <option value="600">Semi-bold</option>
                                    <option value="700">Bold</option>
                                </select>
                            </div>
                        </div>
                        <label className="formCheckLabel">
                            <input
                                type="checkbox"
                                checked={form.bodyStyle.textWrap}
                                onChange={(e) => setBS('textWrap', e.target.checked)}
                            />
                            Mətn bükmə (text wrap)
                        </label>
                    </>
                )}

                <div className="modalActions">
                    <button className="btnSecondary" onClick={onClose}>
                        Ləğv et
                    </button>
                    <button className="btnPrimary" onClick={() => onSave(form)}>
                        Yadda saxla
                    </button>
                </div>
            </div>
        </div>
    );
};
