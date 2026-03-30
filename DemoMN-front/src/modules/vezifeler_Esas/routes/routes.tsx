import { lazy } from 'react';
import { APP_URLS } from '@/services/config/url.config';
import { Route } from '@/app/routing';
import { LazyLoadable } from '@/app/routing/routing.helpers';
import { ListPage, DetailPage } from '../pages';

export const vezifeler_EsasRoutes: Route[] = [
  {
    path: APP_URLS.vezifeler_Esas.base(),
    element: <LazyLoadable page={<ListPage />} />,
    isAuth: true,
    roles: [],
  },
  {
    path: '/vezifeler_Esas/:id',
    element: <LazyLoadable page={<DetailPage />} />,
    isAuth: true,
    roles: [],
  },
  {
    path: '/vezifeler_Esas/create',
    element: <LazyLoadable page={<DetailPage />} />,
    isAuth: true,
    roles: [],
  },
];