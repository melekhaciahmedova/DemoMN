import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router';

import { useAuthStore } from '@/features/auth/store/authStore';

import { UserRole } from '@/shared/constants/enums';
import { DirectionDownIcon, DirectionUpIcon } from '@/shared/icons';

import { NavigationItem } from '../../settings.contants';
import { useSettingsStore } from '../../settings.store';
import { useLayoutStore } from '../layout.store';
import styles from './navbar-content.module.css';

const Navbar_Content = () => {
    const { navigationLinks } = useSettingsStore();
    const { user } = useAuthStore();

    const [openIndex, setOpenIndex] = useState<number | null>(null);
    const location = useLocation();

    const filterRoutesByRole = (routes: NavigationItem[], userRole: UserRole): NavigationItem[] => {
        return routes
            .filter((route) => {
                if (!route.roles || route.roles.length === 0) return true;
                if (userRole === UserRole.ADMIN || userRole === UserRole.SUPER_ADMIN) return true;
                return route.roles.includes(userRole);
            })
            .map((route) => ({
                ...route,
                subLinks: route.subLinks ? filterRoutesByRole(route.subLinks, userRole) : undefined,
            }))
            .filter((route) => route.show !== false);
    };

    const filteredNavigationLinks = filterRoutesByRole(navigationLinks, user.userRole);

    useEffect(() => {
        setOpenIndex(null);
    }, [location.pathname]);

    const handleToggle = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (!event.target || !(event.target as Element).closest(`.${styles.navbar}`)) {
                setOpenIndex(null);
            }
        };

        document.addEventListener('click', handleClickOutside);
        return () => document.removeEventListener('click', handleClickOutside);
    }, []);

    return (
        <nav className={styles.navbar}>
            <ul className={styles.navList}>
                {filteredNavigationLinks.map((item, index) => (
                    <NavItem
                        key={index}
                        item={item}
                        isOpen={openIndex === index}
                        onToggle={() => handleToggle(index)}
                        pathname={location.pathname}
                    />
                ))}
            </ul>
        </nav>
    );
};

const NavItem = ({
    item,
    isOpen,
    onToggle,
    pathname,
}: {
    item: NavigationItem;
    isOpen: boolean;
    onToggle: () => void;
    pathname: string;
}) => {
    const isActive = (href: string, pathname: string) => pathname === href || pathname.startsWith(href + '/');

    const { position } = useLayoutStore();
    const directionClass = position === 'bottom' ? styles.subMenuUp : styles.subMenuDown;

    const isItemActive = isActive(item.href, pathname);

    return (
        <li className={styles.navItem}>
            {item.subLinks?.length ? (
                <div className={`${styles.navButton} ${isItemActive ? styles.active : ''}`} onClick={onToggle}>
                    {item.title}
                    <span className={`${styles.arrow} ${isOpen ? styles.rotated : ''}`}>
                        {position === 'bottom' ? (
                            <DirectionUpIcon className={styles.icon} />
                        ) : (
                            <DirectionDownIcon className={styles.icon} />
                        )}
                    </span>
                </div>
            ) : (
                <Link to={item.href} className={`${styles.navButton} ${isItemActive ? styles.active : ''}`}>
                    {item.title}
                </Link>
            )}

            {item.subLinks && (
                <ul className={`${styles.subMenu} ${directionClass} ${isOpen ? styles.open : ''}`}>
                    {item.subLinks.map((sub, i) => {
                        const isSubActive = isActive(sub.href, pathname);
                        return (
                            <li key={i} className={styles.subMenuItem}>
                                <Link to={sub.href} className={isSubActive ? styles.active : ''}>
                                    {sub.title}
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            )}
        </li>
    );
};

export default Navbar_Content;
