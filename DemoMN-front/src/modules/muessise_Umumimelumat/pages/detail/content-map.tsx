import React from 'react';
import Muessise_UmumimelumatTab from './tabs/muessise_Umumimelumat';
import Muessise_TabelimuessiselerTab from './tabs/muessise_Tabelimuessiseler';


export const contentMap: Record<
    string,
    (ref: React.Ref<any>) => React.ReactNode
> = {
    muessise_Umumimelumat: (ref) => <Muessise_UmumimelumatTab />,
    muessise_Tabelimuessiseler: (ref) => <Muessise_TabelimuessiselerTab />,
	
};