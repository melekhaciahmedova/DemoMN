import React from 'react';
import Bankhesablari_EsasTab from './tabs/bankhesablari_Esas';


export const contentMap: Record<
    string,
    (ref: React.Ref<any>) => React.ReactNode
> = {
    bankhesablari_Esas: (ref) => <Bankhesablari_EsasTab />,
    
};