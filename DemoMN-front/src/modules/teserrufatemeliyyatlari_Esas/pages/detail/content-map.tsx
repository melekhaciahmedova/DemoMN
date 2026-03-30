import React from 'react';
import Teserrufatemeliyyatlari_EsasTab from './tabs/teserrufatemeliyyatlari_Esas';


export const contentMap: Record<
    string,
    (ref: React.Ref<any>) => React.ReactNode
> = {
    teserrufatemeliyyatlari_Esas: (ref) => <Teserrufatemeliyyatlari_EsasTab />,
    
};