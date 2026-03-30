import { lazy, useEffect } from 'react';

import { APP_URLS } from '@/services/config/url.config';

import { departamentRoutes } from '@/modules/departament/routes/routes';

import settingsRoutes from '@/features/_settings';
import S_layout from '@/features/_settings/layout';
import { useLayoutStore } from '@/features/_settings/layout/layout.store';
import { getLayoutFromContext } from '@/features/_settings/layout/layout.utils';
import { useSettingsStore } from '@/features/_settings/settings.store';
import { convertPersonalizationToNavigation } from '@/features/_settings/settings.utils';
import { useThemeStore } from '@/features/_settings/theme/theme.store';
import { addThemeOnHtmlRoot, transformThemeToCss } from '@/features/_settings/theme/theme.utils';
import { useTypographyStore } from '@/features/_settings/typography/typography.store';
import { getTypographyFromContext } from '@/features/_settings/typography/typography.utils';
import { useViewAndContentStore } from '@/features/_settings/view-and-content/view-and-content.store';
import { getViewAndContentFromContext } from '@/features/_settings/view-and-content/view-and-content.utils';
import AuthLayout from '@/features/auth/layout/authLayout';
import { authRoutes } from '@/features/auth/routes/routes';

import { Route } from './index';
import ProtectedRoute from './protectedRoute';

import { mesuliyyetRoluRoutes } from '@/modules/mesuliyyetRolu/routes/routes';
import { melumatMenbeyiRoutes } from '@/modules/melumatMenbeyi/routes/routes';
import { medaxilRoutes } from '@/modules/medaxil/routes/routes';
import { mexaricRoutes } from '@/modules/mexaric/routes/routes';
import { herbiUcotKateqoriyasiRoutes } from '@/modules/herbiUcotKateqoriyasi/routes/routes';
import { fealiyyetNovuRoutes } from '@/modules/fealiyyetNovu/routes/routes';
import { teskilatiHuquqiFormalarRoutes } from '@/modules/teskilatiHuquqiFormalar/routes/routes';
import { bolusdurmeBazasiRoutes } from '@/modules/bolusdurmeBazasi/routes/routes';
import { dovrilikRoutes } from '@/modules/dovrilik/routes/routes';
import { vegiUcotundaDovrilikRoutes } from '@/modules/vegiUcotundaDovrilik/routes/routes';
import { muhasibatUcotundaHesablamaUsuluRoutes } from '@/modules/muhasibatUcotundaHesablamaUsulu/routes/routes';
import { ferqlerNovuRoutes } from '@/modules/ferqlerNovu/routes/routes';
import { cinsRoutes } from '@/modules/cins/routes/routes';
import { kesrDereceSayiRoutes } from '@/modules/kesrDereceSayi/routes/routes';
import { hesabinNovuRoutes } from '@/modules/hesabinNovu/routes/routes';
import { novRoutes } from '@/modules/nov/routes/routes';
import { kontragentinNovuRoutes } from '@/modules/kontragentinNovu/routes/routes';
import { fond_Routes } from '@/modules/fond_/routes/routes';
import { funksionaltesnifatmaddesi_Routes } from '@/modules/funksionaltesnifatmaddesi_/routes/routes';
import { budceproqramininkodlari_Routes } from '@/modules/budceproqramininkodlari_/routes/routes';
import { tesdiqedensexslerucunrollar_Routes } from '@/modules/tesdiqedensexslerucunrollar_/routes/routes';
import { inzibatitesnifat_Routes } from '@/modules/inzibatitesnifat_/routes/routes';
import { teserrufatemeliyyatlari_EsasRoutes } from '@/modules/teserrufatemeliyyatlari_Esas/routes/routes';
import { tesnifatkodununkateqoriyasi_Routes } from '@/modules/tesnifatkodununkateqoriyasi_/routes/routes';
import { vezifeler_EsasRoutes } from '@/modules/vezifeler_Esas/routes/routes';
import { bolme_Routes } from '@/modules/bolme_/routes/routes';
import { filiallar_Routes } from '@/modules/filiallar_/routes/routes';
import { fealiyyetistiqameti_EsasRoutes } from '@/modules/fealiyyetistiqameti_Esas/routes/routes';
import { kassalar_EsasRoutes } from '@/modules/kassalar_Esas/routes/routes';
import { muessise_UmumimelumatRoutes } from '@/modules/muessise_Umumimelumat/routes/routes';
import { catalog69c9533c035ef67479d606c9_EsasRoutes } from '@/modules/catalog69c9533c035ef67479d606c9_Esas/routes/routes';
import { catalog69c965fb035ef67479d606ca_EsasRoutes } from '@/modules/catalog69c965fb035ef67479d606ca_Esas/routes/routes';
import { senedlerintesdiqlenmesimarsrutu_ModalFormRoutes } from '@/modules/senedlerintesdiqlenmesimarsrutu_ModalForm/routes/routes';
import { valyutalar_EsasRoutes } from '@/modules/valyutalar_Esas/routes/routes';
import { bankhesablari_EsasRoutes } from '@/modules/bankhesablari_Esas/routes/routes';
import { imzahuququolanSexsler_EsasRoutes } from '@/modules/imzahuququolanSexsler_Esas/routes/routes';
import { kontragentler_UmumimelumatRoutes } from '@/modules/kontragentler_Umumimelumat/routes/routes';
export const routes: Route[] = [
    {
        path: APP_URLS.root(),
        element: <ProtectedRoute element={<S_layout />} />,
        isAuth: true,
        roles: [],
        // prettier-ignore
        children: [...settingsRoutes, ...departamentRoutes,            ...mesuliyyetRoluRoutes,
            ...melumatMenbeyiRoutes,
            ...medaxilRoutes,
            ...mexaricRoutes,
            ...herbiUcotKateqoriyasiRoutes,
            ...fealiyyetNovuRoutes,
            ...teskilatiHuquqiFormalarRoutes,
            ...bolusdurmeBazasiRoutes,
            ...dovrilikRoutes,
            ...vegiUcotundaDovrilikRoutes,
            ...muhasibatUcotundaHesablamaUsuluRoutes,
            ...ferqlerNovuRoutes,
            ...cinsRoutes,
            ...kesrDereceSayiRoutes,
            ...hesabinNovuRoutes,
            ...novRoutes,
            ...kontragentinNovuRoutes,
            ...fond_Routes,
            ...funksionaltesnifatmaddesi_Routes,
            ...budceproqramininkodlari_Routes,
            ...tesdiqedensexslerucunrollar_Routes,
            ...inzibatitesnifat_Routes,
            ...teserrufatemeliyyatlari_EsasRoutes,
            ...tesnifatkodununkateqoriyasi_Routes,
            ...vezifeler_EsasRoutes,
            ...bolme_Routes,
            ...filiallar_Routes,
            ...fealiyyetistiqameti_EsasRoutes,
            ...kassalar_EsasRoutes,
            ...muessise_UmumimelumatRoutes,
            ...catalog69c9533c035ef67479d606c9_EsasRoutes,
            ...catalog69c965fb035ef67479d606ca_EsasRoutes,
            ...senedlerintesdiqlenmesimarsrutu_ModalFormRoutes,
            ...valyutalar_EsasRoutes,
            ...bankhesablari_EsasRoutes,
            ...imzahuququolanSexsler_EsasRoutes,
            ...kontragentler_UmumimelumatRoutes,
],
    },

    {
        path: APP_URLS.root(),
        element: <AuthLayout />,
        isAuth: true,
        roles: [],
        // prettier-ignore
        children: [...authRoutes,],
    },
];

export const AppInitializer = ({ config }: { config: any }) => {
    useEffect(() => {
        if (typeof config === 'object' && config !== null) {
            const layoutState = getLayoutFromContext(config.extraConfig?.interfaceSettings);
            const viewAndContentState = getViewAndContentFromContext(config.extraConfig?.visualSettings);
            const typographyState = getTypographyFromContext(config.extraConfig?.textSettings);
            const items = convertPersonalizationToNavigation(config.extraConfig?.personalizationMenu);

            useSettingsStore.getState().setNavigationLinks(items);
            useSettingsStore.getState().setInitialNavigationLinks(items);
            useLayoutStore.setState(layoutState);
            useTypographyStore.setState(typographyState);
            useViewAndContentStore.setState(viewAndContentState);

            const currentThemeId = config.extraConfig?.visualSettings.currentTheme;
            const normalizedThemeList = config.extraConfig?.visualSettings?.themes || [];

            const currentTheme: any = normalizedThemeList?.find((t: any) => t.id === currentThemeId);
            const cssTheme = transformThemeToCss(currentTheme);
            if (cssTheme) {
                addThemeOnHtmlRoot(cssTheme);
            }

            useThemeStore.setState({
                themes: normalizedThemeList,
                initialThemes: normalizedThemeList,
                currentTheme: currentThemeId,
                previousTheme: currentThemeId,
                initialTheme: currentThemeId,
                newThemeId: undefined,
                editedTheme: undefined,
            });
        }
    }, [config]);

    return null;
};
