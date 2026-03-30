import { lazy } from 'react';

import { Route } from '@/app/routing';
import { LazyLoadable } from '@/app/routing/routing.helpers';

import { APP_URLS } from '@/services/config/url.config';

import Login from '../pages/Login/Login';

export const authRoutes: Route[] = [
    {
        path: APP_URLS.login(),
        element: <LazyLoadable page={<Login />} />,
        isAuth: true,
        roles: [],
    },
];
