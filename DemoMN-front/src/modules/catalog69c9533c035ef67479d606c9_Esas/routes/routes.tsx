import { lazy } from 'react';
import { APP_URLS } from '@/services/config/url.config';
import { Route } from '@/app/routing';
import { LazyLoadable } from '@/app/routing/routing.helpers';
import { ListPage, DetailPage } from '../pages';

export const catalog69c9533c035ef67479d606c9_EsasRoutes: Route[] = [
  {
    path: APP_URLS.catalog69c9533c035ef67479d606c9_Esas.base(),
    element: <LazyLoadable page={<ListPage />} />,
    isAuth: true,
    roles: [],
  },
  {
    path: '/catalog69c9533c035ef67479d606c9_Esas/:id',
    element: <LazyLoadable page={<DetailPage />} />,
    isAuth: true,
    roles: [],
  },
  {
    path: '/catalog69c9533c035ef67479d606c9_Esas/create',
    element: <LazyLoadable page={<DetailPage />} />,
    isAuth: true,
    roles: [],
  },
];