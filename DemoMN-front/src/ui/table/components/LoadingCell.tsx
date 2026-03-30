import { Skeleton } from 'antd';

export function LoadingCell() {
    return (
        <div
            style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                width: '100%',
                padding: 0,
                height: '100%',
            }}
        >
            <Skeleton active paragraph={false} style={{ width: '100%', height: '100%' }} />
        </div>
    );
}
