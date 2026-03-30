import CircularProgress from '@mui/material/CircularProgress';

interface BottomToolbarProps {
    isInfinite: boolean;
    isLoading?: boolean;
}

export function BottomToolbar({ isInfinite, isLoading }: BottomToolbarProps) {
    if (!isInfinite || !isLoading) {
        return null;
    }

    return (
        <div style={{ display: 'flex', justifyContent: 'center', padding: 12 }}>
            <CircularProgress size={28} />
        </div>
    );
}
