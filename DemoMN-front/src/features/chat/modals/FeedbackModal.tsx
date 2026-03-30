import { StarFeedback, StarFillFeedback } from '@/shared/icons';

import { S_Button, S_Textarea } from '@/ui';
import Modal from '@/ui/dialog';

import styles from '../style.module.css';

interface Props {
    rating: number;
    hover: number;
    comment: string;
    setRating: (v: number) => void;
    setHover: (v: number) => void;
    setComment: (v: string) => void;
    isFeedbackOpen: boolean;
    handleSubmit: () => void;
    handleCancelFeedback: () => void;
}

const FeedbackModal = ({
    rating,
    hover,
    comment,
    isFeedbackOpen,
    handleCancelFeedback,
    handleSubmit,
    setRating,
    setHover,
    setComment,
}: Props) => {
    const isActiveStar = (star: number) => {
        return star <= (hover || rating);
    };

    return (
        <Modal
            title="Çatı qiymətləndirin"
            open={isFeedbackOpen}
            size="xs"
            onOpenChange={() => handleCancelFeedback()}
            footer={
                <div
                    style={{
                        width: '100%',
                        display: 'flex',
                        justifyContent: 'flex-end',
                        gap: 8,
                    }}
                >
                    <S_Button
                        tabIndex={1}
                        type="button"
                        variant="outlined"
                        color="primary"
                        onClick={handleCancelFeedback}
                    >
                        Ləğv et
                    </S_Button>
                    <S_Button
                        tabIndex={2}
                        type="button"
                        variant="primary"
                        color="primary"
                        onClick={handleSubmit}
                        disabled={rating === 0}
                    >
                        Ok
                    </S_Button>
                </div>
            }
        >
            <p className={styles.modalDescription}>
                Xidmətimizi qiymətləndirin və fikrinizi paylaşın. Sizin rəyləriniz texniki dəstəyimizin keyfiyyətini
                artırmağa kömək edir.
            </p>

            <div className={styles.starsContainer}>
                {[1, 2, 3, 4, 5].map((star, i) => (
                    <span
                        key={i}
                        className={`${styles.star} ${isActiveStar(star) ? styles.activeStar : ''}`}
                        onClick={() => setRating(star)}
                        onMouseEnter={() => setHover(star)}
                        onMouseLeave={() => setHover(0)}
                    >
                        {isActiveStar(star) ? (
                            <StarFillFeedback width={20} height={20} />
                        ) : (
                            <StarFeedback width={20} height={20} />
                        )}
                    </span>
                ))}
            </div>

            <S_Textarea
                placeholder="Rəyinizi buraya yazın..."
                maxLength={500}
                showCounter
                height={160}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
            />
        </Modal>
    );
};

export default FeedbackModal;
