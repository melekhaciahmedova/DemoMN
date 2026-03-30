import React, { Suspense } from 'react';

const Table = React.lazy(() => import('@/ui/table/index').then((m) => ({ default: m.Table })));

export const LazyTable = (props: any) => (
    <Suspense fallback={<div style={{ textAlign: 'center', padding: 24 }}>Yüklənir...</div>}>
        <Table {...props} />
    </Suspense>
);
