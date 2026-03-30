import React from 'react';
import Vezifeler_EsasTab from './tabs/vezifeler_Esas';


export const contentMap: Record<
    string,
    (ref: React.Ref<any>) => React.ReactNode
> = {
    vezifeler_Esas: (ref) => <Vezifeler_EsasTab />,
    
};