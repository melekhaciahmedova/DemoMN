import { InputGroup } from 'rsuite';
import CustomProvider from 'rsuite/CustomProvider';
import 'rsuite/DatePicker/styles/index.css';

import dayjs from 'dayjs';

import { RightArrowIcon, RightIcon } from '@/shared/icons';

import S_DatePicker from './date-picker';
import formatPickerLang from './locales/az_AZ';
import styles from './style.module.css';

type CustomDateSelectionProps = {
    label?: string;
    value?: [Date | null, Date | null];
    onChange?: (val: [Date | null, Date | null]) => void;
    error?: string | false;
    placement: string;
    format: string;
    oneTap: boolean;
};

// Date -> "DD-MM-YYYY" string çevirmə köməkçisi
const toStr = (d: Date | null): string | null => {
    if (!d) return null;
    return dayjs(d).format('DD-MM-YYYY');
};

// "DD-MM-YYYY" string -> Date çevirmə köməkçisi
const toDate = (s: string | null): Date | null => {
    if (!s) return null;
    const parsed = dayjs(s, 'DD-MM-YYYY');
    return parsed.isValid() ? parsed.toDate() : null;
};

export default function CustomDateSelection({
    label,
    value,
    onChange,
    error,
    placement,
    format,
    oneTap = false,
}: CustomDateSelectionProps) {
    const [from, to] = value || [null, null];

    const handleFromChange = (val: string | null) => {
        onChange?.([toDate(val), to]);
    };

    const handleToChange = (val: string | null) => {
        onChange?.([from, toDate(val)]);
    };

    return (
        <div className={styles.wrapperAll}>
            {label && <label className={styles.label}>{label}</label>}
            <CustomProvider locale={formatPickerLang()}>
                <S_DatePicker
                    format={format}
                    appearance="subtle"
                    style={{
                        flex: 1,
                        ...(error && typeof error === 'string' ? { borderColor: 'var(--color-red-400)' } : {}),
                    }}
                    value={toStr(from)}
                    onChange={handleFromChange}
                    // @ts-expect-error
                    placement={placement}
                    placeholder="Başlanğıc"
                    oneTap={oneTap}
                />

                <RightIcon
                    width={44}
                    height={32}
                    color="var(--content-secondary, #333)"
                    style={{ transform: 'translateY(4px)' }}
                />

                <S_DatePicker
                    format={format}
                    appearance="subtle"
                    style={{
                        flex: 1,
                        ...(error && typeof error === 'string' ? { borderColor: 'var(--color-red-400)' } : {}),
                    }}
                    value={toStr(to)}
                    onChange={handleToChange}
                    // @ts-expect-error
                    placement={placement}
                    placeholder="Son"
                    oneTap={oneTap}
                />
            </CustomProvider>
            {error && <span className={styles.errorDescription}>{error}</span>}
        </div>
    );
}
