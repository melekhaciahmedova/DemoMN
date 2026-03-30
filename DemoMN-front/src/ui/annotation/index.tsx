import React, { useEffect, useRef, useState } from 'react';

import styles from './style.module.css';

const icons = {
    palette: (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10c.55 0 1-.45 1-1 0-.25-.1-.48-.24-.65-.23-.28-.38-.59-.38-1.03 0-.55.45-1 1-1h1.5c3.03 0 5.5-2.47 5.5-5.5C20.38 6.48 16.88 2 12 2zm-5.5 9c-.83 0-1.5-.67-1.5-1.5S5.67 8 6.5 8 8 8.67 8 9.5 7.33 11 6.5 11zm3-4C8.67 7 8 6.33 8 5.5S8.67 4 9.5 4s1.5.67 1.5 1.5S10.33 7 9.5 7zm5 0c-.83 0-1.5-.67-1.5-1.5S13.67 4 14.5 4s1.5.67 1.5 1.5S15.33 7 14.5 7zm3 4c-.83 0-1.5-.67-1.5-1.5S16.67 8 17.5 8s1.5.67 1.5 1.5-.67 1.5-1.5 1.5z" />
        </svg>
    ),
    brush: (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 19l7-7 3 3-7 7-3-3z" />
            <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
            <path d="M2 2l7.586 7.586" />
        </svg>
    ),
    square: (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="3" width="18" height="18" rx="2" />
        </svg>
    ),
    circle: (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
        </svg>
    ),
    line: (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 19L19 5" />
        </svg>
    ),
    text: (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="4 7 4 4 20 4 20 7" />
            <line x1="9" y1="20" x2="15" y2="20" />
            <line x1="12" y1="4" x2="12" y2="20" />
        </svg>
    ),
};

export default function Annotator() {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const ctxRef = useRef<CanvasRenderingContext2D | null>(null);
    const [isExpanded, setIsExpanded] = useState(false);
    const [tool, setTool] = useState('brush');
    const [color, setColor] = useState('#FF0000');
    const [lineWidth, setLineWidth] = useState(5);
    const [isDrawing, setIsDrawing] = useState(false);
    const [start, setStart] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.strokeStyle = color;
        ctx.lineWidth = lineWidth;
        ctxRef.current = ctx;
    }, []);

    useEffect(() => {
        if (ctxRef.current) {
            ctxRef.current.strokeStyle = color;
            ctxRef.current.lineWidth = lineWidth;
        }
    }, [color, lineWidth]);

    const startDrawing = (e: React.MouseEvent<HTMLCanvasElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        setStart({ x, y });
        setIsDrawing(true);
        ctxRef.current?.beginPath();
        ctxRef.current?.moveTo(x, y);
    };

    const draw = (e: React.MouseEvent<HTMLCanvasElement>) => {
        if (!isDrawing || !ctxRef.current) return;
        const rect = e.currentTarget.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        if (tool === 'brush') {
            ctxRef.current.lineTo(x, y);
            ctxRef.current.stroke();
        }
    };

    const stopDrawing = () => {
        if (!ctxRef.current) return;
        ctxRef.current.closePath();
        setIsDrawing(false);
    };

    return (
        <>
            <canvas
                ref={canvasRef}
                className={styles.canvas}
                onMouseDown={startDrawing}
                onMouseMove={draw}
                onMouseUp={stopDrawing}
                onMouseLeave={stopDrawing}
            />

            <div className={`${styles.toolbar} ${isExpanded ? styles.expanded : ''}`}>
                <button className={styles.toggle} onClick={() => setIsExpanded(!isExpanded)}>
                    {isExpanded ? '✕' : icons.palette}
                </button>

                <div className={styles.tools}>
                    <button
                        className={`${styles.btn} ${tool === 'brush' ? styles.active : ''}`}
                        onClick={() => setTool('brush')}
                    >
                        {icons.brush}
                    </button>
                    <button
                        className={`${styles.btn} ${tool === 'rectangle' ? styles.active : ''}`}
                        onClick={() => setTool('rectangle')}
                    >
                        {icons.square}
                    </button>
                    <button
                        className={`${styles.btn} ${tool === 'circle' ? styles.active : ''}`}
                        onClick={() => setTool('circle')}
                    >
                        {icons.circle}
                    </button>
                    <button
                        className={`${styles.btn} ${tool === 'line' ? styles.active : ''}`}
                        onClick={() => setTool('line')}
                    >
                        {icons.line}
                    </button>
                    <button
                        className={`${styles.btn} ${tool === 'text' ? styles.active : ''}`}
                        onClick={() => setTool('text')}
                    >
                        {icons.text}
                    </button>

                    <div className={styles.separator}></div>

                    <div className={styles.options}>
                        <input type="color" value={color} onChange={(e) => setColor(e.target.value)} />
                        <input
                            type="range"
                            min="1"
                            max="50"
                            value={lineWidth}
                            onChange={(e) => setLineWidth(Number(e.target.value))}
                        />
                    </div>
                </div>
            </div>
        </>
    );
}
