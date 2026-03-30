import React from 'react';
import Fealiyyetistiqameti_EsasTab from './tabs/fealiyyetistiqameti_Esas';


export const contentMap: Record<
    string,
    (ref: React.Ref<any>) => React.ReactNode
> = {
    fealiyyetistiqameti_Esas: (ref) => <Fealiyyetistiqameti_EsasTab />,
    
};