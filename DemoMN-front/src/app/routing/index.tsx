import { RouterProvider, createHashRouter } from 'react-router';

import { useAuthStore } from '@/features/auth/store/authStore';

import { UserRole } from '@/shared/constants/enums';

import ErrorBoundary from './error-boundary';
import NotFoundPage from './not-found';
import { routes } from './routes';

export type Route = {
    path: string;
    isAuth?: boolean;
    roles?: UserRole[];
    element: JSX.Element;
    children?: Route[];
    roleName?: any;
};

const getRoutes = (): Route[] => {
    const { user } = useAuthStore();
    const userRole = user?.userRole ?? UserRole.SIMPLE_USER;

    const filterRoutesByRole = (routes: Route[], role: UserRole): Route[] => {
        return routes
            .filter((route) => {
                if (!route.roles || route.roles.length === 0) return true;
                if (role === UserRole.ADMIN || role === UserRole.SUPER_ADMIN) return true;
                return route.roles.includes(role);
            })
            .map((route) => ({
                ...route,
                children: route.children ? filterRoutesByRole(route.children, role) : undefined,
            }));
    };

    return [
        ...filterRoutesByRole(routes, userRole),
        {
            path: '*',
            isAuth: false,
            element: <NotFoundPage />,
            roles: [],
        },
    ];
};

export default function Routing() {
    const routeConfig = getRoutes().map((route) => ({
        ...route,
        errorElement: <ErrorBoundary />,
    }));

    if (routeConfig.length === 0) {
        return null;
    }

    const router = createHashRouter(routeConfig);

    return <RouterProvider router={router} />;
}
