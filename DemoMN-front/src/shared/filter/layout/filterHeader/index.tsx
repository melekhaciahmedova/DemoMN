import { S_Button } from '@/ui';

import { ArrowLeftIcon, DiskIcon, SortCircle } from '../../shared/icons';
import { capitalizeFirst } from '../../utils/stringUtils';
import styles from './style.module.css';

interface Props {
    onSortClick: () => void;
    sortMode: boolean;
    onSaveSort: () => void;
    onSaveFilters: () => void;
    disableSave?: boolean;
    filterName?: string;
    hideActions?: boolean;
    isDefault?: boolean;
    onCancelSort?: () => void;
}
const FilterHeader: React.FC<Props> = ({
    onSortClick,
    sortMode,
    onSaveSort,
    onSaveFilters,
    onCancelSort,
    disableSave = false,
    hideActions,
    filterName,
    isDefault = false,
}) => {
    const handleBack = () => {};

    return (
        <>
            <div className={styles.filterHeader}>
                <h1 className={styles.filterTitle}>
                    {isDefault && filterName && (
                        <span style={{ marginLeft: 8, fontSize: 14, color: 'var(--content-tertiary)' }}>
                            Default filter :&nbsp;
                        </span>
                    )}
                    {capitalizeFirst(filterName)}
                </h1>
                {!hideActions && (
                    <div className={styles.filterHeaderButtons}>
                        {/* {sortMode && (
                            <S_Button onClick={onCancelSort} color="primary" variant="inverse">
                                Ləğv et
                            </S_Button>
                        )} */}
                        <S_Button
                            onClick={() => {
                                if (sortMode) {
                                    onSaveSort();
                                } else {
                                    onSortClick();
                                }
                            }}
                            color="secondary"
                            variant="primary"
                        >
                            {sortMode ? (
                                <>
                                    <DiskIcon width={16} height={16} color="var(--content-secondary-brand-bold)" />
                                </>
                            ) : (
                                <SortCircle width={16} height={16} color="var(--content-secondary-brand-bold)" />
                            )}
                        </S_Button>
                        {!sortMode && (
                            <S_Button color="primary" variant="primary" onClick={onSaveFilters} disabled={disableSave}>
                                <DiskIcon width={16} height={16} color="var(--clr-content-brand-light)" />
                            </S_Button>
                        )}
                    </div>
                )}
            </div>
        </>
    );
};

export default FilterHeader;
