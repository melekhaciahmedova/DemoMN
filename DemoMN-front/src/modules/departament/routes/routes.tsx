import { lazy } from 'react';

import { Route } from '@/app/routing';
import { LazyLoadable } from '@/app/routing/routing.helpers';

import { APP_URLS } from '@/services/config/url.config';

import { DetailPage, ListPage } from '../pages';

export const departamentRoutes: Route[] = [
    {
        path: APP_URLS.departament.base(),
        element: <LazyLoadable page={<ListPage />} />,
        isAuth: true,
        roles: [],
    },
    {
        path: '/departament/:id',
        element: <LazyLoadable page={<DetailPage />} />,
        isAuth: true,
        roles: [],
    },
    {
        path: '/departament/create',
        element: <LazyLoadable page={<DetailPage />} />,
        isAuth: true,
        roles: [],
    },
];
