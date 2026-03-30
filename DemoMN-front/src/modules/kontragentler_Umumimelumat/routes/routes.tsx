import { lazy } from 'react';
import { APP_URLS } from '@/services/config/url.config';
import { Route } from '@/app/routing';
import { LazyLoadable } from '@/app/routing/routing.helpers';
import { ListPage, DetailPage } from '../pages';

export const kontragentler_UmumimelumatRoutes: Route[] = [
  {
    path: APP_URLS.kontragentler_Umumimelumat.base(),
    element: <LazyLoadable page={<ListPage />} />,
    isAuth: true,
    roles: [],
  },
  {
    path: '/kontragentler_Umumimelumat/:id',
    element: <LazyLoadable page={<DetailPage />} />,
    isAuth: true,
    roles: [],
  },
  {
    path: '/kontragentler_Umumimelumat/create',
    element: <LazyLoadable page={<DetailPage />} />,
    isAuth: true,
    roles: [],
  },
];