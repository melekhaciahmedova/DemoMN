import { useState } from 'react';

export const useChatFeedback = () => {
    const [isFeedbackOpen, setIsFeedbackOpen] = useState<boolean>(false);
    const [rating, setRating] = useState<number>(0);
    const [hover, setHover] = useState<number>(0);
    const [comment, setComment] = useState<string>('');

    const handleCancelFeedback = () => {
        setIsFeedbackOpen(false);
        setRating(0);
        setComment('');
    };

    const consoleObj = {
        rating: rating,
        comment: comment,
    };

    const handleSubmit = () => {
        console.log('Comment + Rating', consoleObj);
        setIsFeedbackOpen(false);
    };

    return {
        isFeedbackOpen,
        setIsFeedbackOpen,
        rating,
        setRating,
        hover,
        setHover,
        comment,
        setComment,
        handleCancelFeedback,
        handleSubmit,
    };
};
