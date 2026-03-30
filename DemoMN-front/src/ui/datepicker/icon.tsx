const DateIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg
        viewBox="0 0 16 16"
        xmlns="http://www.w3.org/2000/svg"
        stroke="currentColor"
        strokeWidth={1.5}
        style={{ fill: 'none' }}
        {...props}
    >
        <path d="M2 6.33334C2 4.1242 3.79086 2.33334 6 2.33334H10C12.2091 2.33334 14 4.1242 14 6.33334V10.6667C14 12.8758 12.2091 14.6667 10 14.6667H6C3.79086 14.6667 2 12.8758 2 10.6667V6.33334Z" />
        <path d="M2 6H14" strokeLinecap="round" />
        <path d="M5.33331 1.33334V3.33334" strokeLinecap="round" />
        <path d="M10.6667 1.33334V3.33334" strokeLinecap="round" />
        <circle cx="8" cy="10" r="0.8" fill="currentColor" stroke="none" />
        <circle cx="10.6667" cy="10" r="0.8" fill="currentColor" stroke="none" />
        <circle cx="5.33335" cy="10" r="0.8" fill="currentColor" stroke="none" />
    </svg>
);

export default DateIcon;
