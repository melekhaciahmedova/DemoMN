import React from 'react';
import Valyutalar_EsasTab from './tabs/valyutalar_Esas';


export const contentMap: Record<
    string,
    (ref: React.Ref<any>) => React.ReactNode
> = {
    valyutalar_Esas: (ref) => <Valyutalar_EsasTab />,
    
};