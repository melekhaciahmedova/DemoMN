import { useRef } from 'react';

export const useDragScroll = () => {
    const ref = useRef<HTMLDivElement>(null);

    const onPointerDown = (e: React.PointerEvent) => {
        const el = ref.current;
        if (!el) return;

        e.preventDefault();

        const startX = e.pageX;
        const startY = e.pageY;

        const scrollLeft = el.scrollLeft;
        const scrollTop = el.scrollTop;

        let lockedAxis: 'x' | 'y' | null = null;

        const move = (ev: PointerEvent) => {
            const dx = ev.pageX - startX;
            const dy = ev.pageY - startY;

            // axis lock
            if (lockedAxis === null) {
                if (Math.abs(dx) > Math.abs(dy)) lockedAxis = 'x';
                else lockedAxis = 'y';
            }

            if (lockedAxis === 'x') {
                el.scrollLeft = scrollLeft - dx;
            } else {
                el.scrollTop = scrollTop - dy;
            }
        };

        const up = () => {
            lockedAxis = null;
            window.removeEventListener('pointermove', move);
            window.removeEventListener('pointerup', up);
        };

        window.addEventListener('pointermove', move);
        window.addEventListener('pointerup', up);
    };

    return { ref, onPointerDown };
};
