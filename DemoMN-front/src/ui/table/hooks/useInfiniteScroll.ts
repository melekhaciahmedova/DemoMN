import { useCallback } from 'react';

interface UseInfiniteScrollProps {
    isLoading?: boolean;
    isInfinite: boolean;
    totalFetched: number;
    totalDBRowCount: number;
    fetchMoreData: () => void;
}

export function useInfiniteScroll({
    isLoading,
    isInfinite,
    totalFetched,
    totalDBRowCount,
    fetchMoreData,
}: UseInfiniteScrollProps) {
    const fetchMoreOnBottomReached = useCallback(
        (containerRefElement?: HTMLDivElement | null) => {
            if (containerRefElement) {
                const { scrollHeight, scrollTop, clientHeight } = containerRefElement;
                if (
                    !isLoading &&
                    isInfinite &&
                    totalFetched < totalDBRowCount &&
                    scrollHeight - scrollTop - clientHeight < 10
                ) {
                    fetchMoreData();
                }
            }
        },
        [fetchMoreData, totalFetched, totalDBRowCount, isInfinite, isLoading]
    );

    return { fetchMoreOnBottomReached };
}
