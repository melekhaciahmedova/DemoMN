import { useCallback, useEffect, useRef, useState } from 'react';
import React from 'react';

import type { UseTableResizeOptions, UseTableResizeReturn } from './types';

const MIN_SPAN = 2;
const MAX_SPAN = 12;

export function useTableResize({
    initialSpan,
    gridColPx,
    minSpan = MIN_SPAN,
    maxSpan = MAX_SPAN,
    onSpanChange,
}: UseTableResizeOptions): UseTableResizeReturn {
    const [currentSpan, setCurrentSpan] = useState<number>(Math.min(Math.max(initialSpan, minSpan), maxSpan));
    const [dragWidthPx, setDragWidthPx] = useState<number | null>(null);
    const [isResizing, setIsResizing] = useState<boolean>(false);

    const startXRef = useRef<number>(0);
    const startWidthPxRef = useRef<number>(0);

    const widthPx = dragWidthPx !== null ? dragWidthPx : currentSpan * gridColPx;

    const handleMouseDown = useCallback(
        (e: React.MouseEvent | React.PointerEvent): void => {
            e.preventDefault();
            e.stopPropagation();

            startXRef.current = e.clientX;
            startWidthPxRef.current = currentSpan * gridColPx;
            setIsResizing(true);
            setDragWidthPx(startWidthPxRef.current);
        },
        [currentSpan, gridColPx]
    );

    useEffect(() => {
        if (!isResizing) return;

        const onPointerMove = (e: PointerEvent): void => {
            const delta = e.clientX - startXRef.current;
            const rawW = startWidthPxRef.current + delta;
            const clamped = Math.min(Math.max(rawW, minSpan * gridColPx), maxSpan * gridColPx);
            setDragWidthPx(clamped);
        };

        const onPointerUp = (e: PointerEvent): void => {
            const delta = e.clientX - startXRef.current;
            const rawW = startWidthPxRef.current + delta;
            const snapped = Math.round(rawW / gridColPx);
            const newSpan = Math.min(Math.max(snapped, minSpan), maxSpan);

            setCurrentSpan(newSpan);
            setDragWidthPx(null);
            setIsResizing(false);
            onSpanChange?.(newSpan);
        };

        document.addEventListener('pointermove', onPointerMove);
        document.addEventListener('pointerup', onPointerUp);

        return () => {
            document.removeEventListener('pointermove', onPointerMove);
            document.removeEventListener('pointerup', onPointerUp);
        };
    }, [isResizing, gridColPx, minSpan, maxSpan, onSpanChange]);

    useEffect(() => {
        const clamped = Math.min(Math.max(initialSpan, minSpan), maxSpan);
        setCurrentSpan(clamped);
    }, [initialSpan, minSpan, maxSpan]);

    return { currentSpan, widthPx, isResizing, handleMouseDown };
}
