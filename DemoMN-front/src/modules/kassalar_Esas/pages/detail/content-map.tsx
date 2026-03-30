import React from 'react';
import Kassalar_EsasTab from './tabs/kassalar_Esas';


export const contentMap: Record<
    string,
    (ref: React.Ref<any>) => React.ReactNode
> = {
    kassalar_Esas: (ref) => <Kassalar_EsasTab />,
    
};