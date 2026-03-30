import React, { useState } from 'react';

import { IconClose } from './Icons';
import { INPUT_TYPES } from './defaults';
import type { ColumnEditorModalProps, TableColumn } from './types';

export const ColumnEditorModal: React.FC<ColumnEditorModalProps> = ({ column, onSave, onClose }) => {
    const [form, setForm] = useState<TableColumn>({ ...column });

    const set = <K extends keyof TableColumn>(key: K, value: TableColumn[K]): void => {
        setForm((prev) => ({ ...prev, [key]: value }));
    };

    const handleSave = (): void => {
        if (!form.title.trim()) return;
        onSave(form);
    };

    return (
        <div className="modalOverlay" onMouseDown={onClose}>
            <div className="modalBox" onMouseDown={(e) => e.stopPropagation()}>
                <div className="modalHeader">
                    <span className="modalTitle">Sütun redaktəsi</span>
                    <button className="modalCloseBtn" onClick={onClose}>
                        <IconClose />
                    </button>
                </div>

                <hr className="modalDivider" />

                <div className="formGroup">
                    <label className="formLabel">Başlıq</label>
                    <input
                        className="formInput"
                        value={form.title}
                        autoFocus
                        placeholder="Sütun adı"
                        onChange={(e) => set('title', e.target.value)}
                    />
                </div>

                <div className="formGroup">
                    <label className="formLabel">Input tipi</label>
                    <select
                        className="formSelect"
                        value={form.type}
                        onChange={(e) => set('type', e.target.value as TableColumn['type'])}
                    >
                        {INPUT_TYPES.map((t) => (
                            <option key={t} value={t}>
                                {t}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Grid width */}
                <div className="formGroup">
                    <label className="formLabel">Grid genişliyi (1 – 12)</label>
                    <input
                        className="formInput"
                        type="number"
                        min={1}
                        max={12}
                        value={form.gridWidth}
                        onChange={(e) => set('gridWidth', Math.max(1, Math.min(12, Number(e.target.value))))}
                    />
                </div>

                <hr className="modalDivider" />
                <div className="formSectionLabel">Validation</div>

                <label className="formCheckLabel">
                    <input
                        type="checkbox"
                        checked={form.required}
                        onChange={(e) => set('required', e.target.checked)}
                    />
                    Məcburi sahə
                </label>

                {form.type !== 'CheckBox' && form.type !== 'Date' && (
                    <div className="formRow">
                        <div className="formGroup">
                            <label className="formLabel">Min uzunluq</label>
                            <input
                                className="formInput"
                                type="number"
                                min={0}
                                value={form.minLength}
                                placeholder="—"
                                onChange={(e) => set('minLength', e.target.value === '' ? '' : Number(e.target.value))}
                            />
                        </div>
                        <div className="formGroup">
                            <label className="formLabel">Max uzunluq</label>
                            <input
                                className="formInput"
                                type="number"
                                min={0}
                                value={form.maxLength}
                                placeholder="—"
                                onChange={(e) => set('maxLength', e.target.value === '' ? '' : Number(e.target.value))}
                            />
                        </div>
                    </div>
                )}

                {(form.type === 'TextBox' || form.type === 'NumberBox') && (
                    <div className="formGroup">
                        <label className="formLabel">Pattern (regex)</label>
                        <input
                            className="formInput"
                            value={form.pattern}
                            placeholder="Məs: ^[A-Z]+"
                            onChange={(e) => set('pattern', e.target.value)}
                        />
                    </div>
                )}

                <div className="modalActions">
                    <button className="btnSecondary" onClick={onClose}>
                        Ləğv et
                    </button>
                    <button className="btnPrimary" onClick={handleSave}>
                        Yadda saxla
                    </button>
                </div>
            </div>
        </div>
    );
};
