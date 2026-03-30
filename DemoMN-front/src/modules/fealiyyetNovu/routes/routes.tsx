import { lazy } from 'react';
import { APP_URLS } from '@/services/config/url.config';
import { Route } from '@/app/routing';
import { LazyLoadable } from '@/app/routing/routing.helpers';
import { ListPage } from '../pages';

export const fealiyyetNovuRoutes: Route[] = [
  {
    path: APP_URLS.fealiyyetNovu.base(),
    element: <LazyLoadable page={<ListPage />} />,
    isAuth: true,
    roles: [],
  },

];