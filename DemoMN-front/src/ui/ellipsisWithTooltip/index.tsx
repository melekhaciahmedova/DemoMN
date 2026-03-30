import { useEffect, useRef, useState } from 'react';

import Tooltip from '@mui/material/Tooltip';

type Props = {
    value: string;
};

export const EllipsisWithTooltip = ({ value }: Props) => {
    const ref = useRef<HTMLDivElement>(null);
    const [isEllipsed, setIsEllipsed] = useState(false);
    const rafId = useRef<number | null>(null);

    const checkEllipsis = () => {
        const el = ref.current;
        if (!el) return;

        const next = el.scrollWidth > el.clientWidth;
        setIsEllipsed((prev) => (prev !== next ? next : prev));
    };

    useEffect(() => {
        const el = ref.current;
        if (!el) return;

        const parent = el.parentElement;

        const observer = new ResizeObserver(() => {
            if (rafId.current) cancelAnimationFrame(rafId.current);

            rafId.current = requestAnimationFrame(checkEllipsis);
        });

        observer.observe(el);
        if (parent) observer.observe(parent);

        checkEllipsis();

        return () => {
            observer.disconnect();
            if (rafId.current) cancelAnimationFrame(rafId.current);
        };
    }, [value]);

    const content = (
        <div
            ref={ref}
            style={{
                width: '100%',
                minWidth: 0,
                overflow: 'hidden',
                whiteSpace: 'nowrap',
                textOverflow: 'ellipsis',
            }}
        >
            {value}
        </div>
    );

    if (!isEllipsed) return content;

    return (
        <Tooltip title={value} placement="top" arrow disableInteractive PopperProps={{ sx: { zIndex: 15000 } }}>
            {content}
        </Tooltip>
    );
};
