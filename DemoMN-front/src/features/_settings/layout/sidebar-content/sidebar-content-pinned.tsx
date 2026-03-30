import { Dispatch, FC, SetStateAction } from 'react';
import { NavLink, useLocation } from 'react-router';

import { useAuthStore } from '@/features/auth/store/authStore';

import { UserRole } from '@/shared/constants/enums';
import { cls } from '@/shared/utils';

import { S_ContextMenu2 } from '@/ui';

import { NavigationItem, getIconById } from '../../settings.contants';
import { useSettingsStore } from '../../settings.store';
import { useLayoutStore } from '../layout.store';
import styles from './sidebar.module.css';

interface ISidebar_Content_PinnedProps {
    subMenuOpen: string | null;
    setSubMenuOpen: Dispatch<SetStateAction<string | null>>;
    toggleSubMenu: (itemHref: string, navigateToPage?: boolean) => void;
}

const IconComponent = ({ link }: { link: NavigationItem }) => {
    const Icon = link.icon || getIconById(link.id);
    return <div>{Icon && <Icon />}</div>;
};
const Sidebar_Content_Pinned: FC<ISidebar_Content_PinnedProps> = ({ subMenuOpen, setSubMenuOpen, toggleSubMenu }) => {
    const { navigationLinks } = useSettingsStore();
    const { position } = useLayoutStore();
    const { user } = useAuthStore();
    const location = useLocation();

    const filterRoutesByRole = (routes: NavigationItem[], userRole: UserRole): NavigationItem[] => {
        return routes
            .filter((route) => {
                if (route.show === false) return false;
                if (!route.roles || route.roles.length === 0) return true;
                if (userRole === UserRole.ADMIN || userRole === UserRole.SUPER_ADMIN) return true;
                return route.roles.includes(userRole);
            })
            .map((route) => ({
                ...route,
                subLinks: route.subLinks ? filterRoutesByRole(route.subLinks, userRole) : undefined,
            }));
    };

    const filteredNavigationLinks = filterRoutesByRole(navigationLinks, user.userRole);

    const sublink = (link: NavigationItem, isOpen: boolean) => {
        const isSubLinkActive = link.subLinks?.some((s) => location.pathname === s.href);

        return (
            <div className={styles.pinnedSubMenu}>
                <S_ContextMenu2
                    trigger="click"
                    menuPosition={position}
                    isOpen={isOpen}
                    onClose={() => setSubMenuOpen(null)}
                    triggerBox={
                        <button
                            className={cls(styles.pinnedLink, (isOpen || isSubLinkActive) && styles.pinnedParentActive)}
                            onClick={(e) => {
                                e.preventDefault();
                                toggleSubMenu(link.href);
                            }}
                            title={link.title}
                            aria-expanded={isOpen}
                        >
                            <IconComponent link={link} />
                        </button>
                    }
                >
                    {link?.subLinks?.length > 0 && (
                        <div className={styles.subLinkItemsContainer}>
                            {link?.subLinks?.map((sublink, idx) => (
                                <NavLink
                                    to={sublink.href}
                                    key={`${link.href}-${sublink.href}-${idx}`}
                                    className={({ isActive }) => cls(styles.pinnedLink, isActive && styles.linkActive)}
                                    onClick={() => setSubMenuOpen(null)}
                                >
                                    {sublink.title}
                                </NavLink>
                            ))}
                        </div>
                    )}
                </S_ContextMenu2>
            </div>
        );
    };

    return (
        <ul className={styles.pinned}>
            {filteredNavigationLinks.map((link: any, idx) => {
                const isOpen = subMenuOpen === link.href;

                return (
                    <li className={styles.pinnedItem} key={`${link.href}-${idx}`}>
                        {link.subLinks?.length ? (
                            sublink(link, isOpen)
                        ) : link?.disabled ? (
                            link?.icon && <link.icon />
                        ) : (
                            <NavLink
                                to={link.href}
                                className={({ isActive }) =>
                                    cls(styles.pinnedLink, isActive && subMenuOpen === null && styles.linkActive)
                                }
                                onClick={() => setSubMenuOpen(null)}
                                title={link.title}
                            >
                                <IconComponent link={link} />
                            </NavLink>
                        )}
                    </li>
                );
            })}
        </ul>
    );
};

export default Sidebar_Content_Pinned;
