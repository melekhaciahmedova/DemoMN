import React from 'react';
import Kontragentler_UmumimelumatTab from './tabs/kontragentler_Umumimelumat';


export const contentMap: Record<
    string,
    (ref: React.Ref<any>) => React.ReactNode
> = {
    kontragentler_Umumimelumat: (ref) => <Kontragentler_UmumimelumatTab />,
    
};