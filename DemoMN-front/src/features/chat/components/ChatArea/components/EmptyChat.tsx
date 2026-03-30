import { EmptyChatIcon, PlusIcon, RemoveIcon } from '@/shared/icons';

import { S_Button } from '@/ui';
import S_Chips from '@/ui/chips';

import styles from '../../../style.module.css';

interface EmptyChatProps {
    selectedCategory: any;
    onAddCategory: () => void;
    onRemoveCategory: () => void;
}

export const EmptyChat: React.FC<EmptyChatProps> = ({ onAddCategory, onRemoveCategory, selectedCategory }) => {
    return (
        <div className={styles.emptyChat}>
            <EmptyChatIcon width={95} height={95} />
            <h3>Probleminizi daxil edin</h3>
            <p>
                Zəhmət olmasa yaşadığınız problemi və ya sualı ətraflı şəkildə izah edin ki, sizə daha tez kömək edə
                bilək.
            </p>
            {selectedCategory ? (
                <S_Chips
                    label={selectedCategory?.label}
                    type="outlined-fill"
                    rightIcon={<RemoveIcon width={16} height={16} />}
                    onRightIconClick={onRemoveCategory}
                />
            ) : (
                <S_Button variant="inverse" color="primary" onClick={onAddCategory}>
                    <PlusIcon width={16} height={16} /> Kateqoriya əlavə et
                </S_Button>
            )}
        </div>
    );
};
