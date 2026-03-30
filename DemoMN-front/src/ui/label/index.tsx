import React, { forwardRef, useEffect, useRef, useState } from 'react';

import { cls } from '@/shared/utils';

import S_Tooltip from '../tooltip';
// import ResizeHandle from "@/pages/codeGenerator/components/canvas/ResizeHandle";
import styles from './style.module.css';

export interface LabelStyleVars {
    fontSize?: string;
    fontWeight?: string | number;
    color?: string;
    backgroundColor?: string;
}

interface S_LabelProps {
    label: string;
    labelStyle?: LabelStyleVars;
    line?: boolean;
    col?: number;
    row?: number;
    colSpan?: number;
    rowSpan?: number;

    style?: React.CSSProperties;
    className?: string;
}

const S_Label = forwardRef<HTMLDivElement, S_LabelProps>((props, ref) => {
    const {
        label,
        line,
        labelStyle,
        col = 1,
        row = 1,
        colSpan = 12,
        rowSpan = 1,
        style,
        className,
        // item,
        ...rootProps
    } = props;

    const gridStyle: React.CSSProperties = {
        gridColumn: `${col} / span ${colSpan}`,
        gridRow: `${row} / span ${rowSpan}`,
    };

    const labelStyleVars = {
        ...(labelStyle?.fontSize && { '--label-fs': labelStyle.fontSize }),
        ...(labelStyle?.fontWeight && { '--label-fw': labelStyle.fontWeight }),
        ...(labelStyle?.color && { '--label-color': labelStyle.color }),
        ...(labelStyle?.backgroundColor && {
            '--label-bg': labelStyle.backgroundColor,
        }),
    } as React.CSSProperties;

    const textRef = useRef<HTMLSpanElement>(null);
    const [isOverflow, setIsOverflow] = useState(false);

    useEffect(() => {
        const el = textRef.current;
        if (!el) return;

        const check = () => setIsOverflow(el.scrollWidth > el.clientWidth);
        check();

        const ro = new ResizeObserver(check);
        ro.observe(el);
        return () => ro.disconnect();
    }, [label, colSpan]);

    return (
        <div
            {...rootProps}
            ref={ref}
            className={cls(styles.labelRoot, className)}
            style={{ ...gridStyle, ...labelStyleVars }}
        >
            <S_Tooltip content={label} disabled={!isOverflow} position="top">
                <div className={styles.labelContent}>
                    <span ref={textRef} className={styles.labelText}>
                        {label}
                    </span>

                    {line && <span className={styles.line} />}
                </div>
            </S_Tooltip>
        </div>
    );
});

export default S_Label;
