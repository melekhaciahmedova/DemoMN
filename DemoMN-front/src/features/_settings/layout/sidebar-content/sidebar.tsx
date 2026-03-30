import { Dispatch, FC, SetStateAction, useEffect } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router';

import { useAuthStore } from '@/features/auth/store/authStore';

import { UserRole } from '@/shared/constants/enums';
import { DirectionDownIcon } from '@/shared/icons';
import { cls } from '@/shared/utils';

import { S_Tooltip } from '@/ui';

import { NavigationItem, getIconById } from '../../settings.contants';
import { useSettingsStore } from '../../settings.store';
import { useTabStore } from '../header-tab/store/tabStore';
import { useLayoutStore } from '../layout.store';
import Sidebar_Content_Pinned from './sidebar-content-pinned';
import styles from './sidebar.module.css';

const IconComponent = ({ link }: { link: NavigationItem }) => {
    const Icon = link.icon || getIconById(link.id);
    return <div>{Icon && <Icon />}</div>;
};

const LinkLabel = ({ title }: { title: string }) => (
    <S_Tooltip content={title} position="right">
        <span className={styles.linkText}>{title}</span>
    </S_Tooltip>
);

interface Props {
    subMenuOpen: string | null;
    setSubMenuOpen: Dispatch<SetStateAction<string | null>>;
    open: boolean;
    setOpen: Dispatch<SetStateAction<boolean>>;
}

const Sidebar: FC<Props> = ({ subMenuOpen, setSubMenuOpen, open }) => {
    const { navigationLinks } = useSettingsStore();

    const generatorLinks: NavigationItem[] = [
        {
            id: "mesuliyyetRolu",
            title: "Məsuliyyət rolu",
            href: "mesuliyyetRolu",
            show: true,
            order: 1,
        },


        {
            id: "melumatMenbeyi",
            title: "Məlumat mənbəyi",
            href: "melumatMenbeyi",
            show: true,
            order: 2,
        },


        {
            id: "medaxil",
            title: "Mədaxil",
            href: "medaxil",
            show: true,
            order: 3,
        },


        {
            id: "mexaric",
            title: "Məxaric",
            href: "mexaric",
            show: true,
            order: 4,
        },


        {
            id: "herbiUcotKateqoriyasi",
            title: "Hərbi xidmət uçotu kateqoriyası",
            href: "herbiUcotKateqoriyasi",
            show: true,
            order: 5,
        },


        {
            id: "fealiyyetNovu",
            title: "Fəaliyyət növü",
            href: "fealiyyetNovu",
            show: true,
            order: 6,
        },


        {
            id: "teskilatiHuquqiFormalar",
            title: "Hüquqi şəxslərin təşkilati-hüquqi formaları",
            href: "teskilatiHuquqiFormalar",
            show: true,
            order: 7,
        },


        {
            id: "bolusdurmeBazasi",
            title: "Fəaliyyət növləri üzrə bölüşdürmə bazası",
            href: "bolusdurmeBazasi",
            show: true,
            order: 8,
        },


        {
            id: "dovrilik",
            title: "Mühasibat uçotunda, dövrilik",
            href: "dovrilik",
            show: true,
            order: 9,
        },


        {
            id: "vegiUcotundaDovrilik",
            title: "Vergi uçotunda, dövrilik",
            href: "vegiUcotundaDovrilik",
            show: true,
            order: 10,
        },


        {
            id: "muhasibatUcotundaHesablamaUsulu",
            title: "Mühasibat uçotunda hesablama üsulu",
            href: "muhasibatUcotundaHesablamaUsulu",
            show: true,
            order: 11,
        },


        {
            id: "ferqlerNovu",
            title: "Fərqlər növü MUQ 18/02",
            href: "ferqlerNovu",
            show: true,
            order: 12,
        },


        {
            id: "cins",
            title: "Cins",
            href: "cins",
            show: true,
            order: 13,
        },


        {
            id: "kesrDereceSayi",
            title: "Kəsr hissənin dərəcə sayı",
            href: "kesrDereceSayi",
            show: true,
            order: 14,
        },


        {
            id: "hesabinNovu",
            title: "Hesabın növü",
            href: "hesabinNovu",
            show: true,
            order: 15,
        },


        {
            id: "nov",
            title: "Növü",
            href: "nov",
            show: true,
            order: 16,
        },


        {
            id: "kontragentinNovu",
            title: "Kontragentin növü",
            href: "kontragentinNovu",
            show: true,
            order: 17,
        },


        {
            id: "fond_",
            title: "Fond",
            href: "fond_",
            show: true,
            order: 18,
        },


        {
            id: "funksionaltesnifatmaddesi_",
            title: "Funksional təsnifat maddəsi",
            href: "funksionaltesnifatmaddesi_",
            show: true,
            order: 19,
        },


        {
            id: "budceproqramininkodlari_",
            title: "Büdcə proqramının kodları",
            href: "budceproqramininkodlari_",
            show: true,
            order: 20,
        },


        {
            id: "tesdiqedensexslerucunrollar_",
            title: "Təsdiq edən şəxslər üçün rollar",
            href: "tesdiqedensexslerucunrollar_",
            show: true,
            order: 21,
        },


        {
            id: "inzibatitesnifat_",
            title: "İnzibati təsnifat",
            href: "inzibatitesnifat_",
            show: true,
            order: 22,
        },


        {
            id: "teserrufatemeliyyatlari_Esas",
            title: "Təsərrüfat əməliyyatları",
            href: "teserrufatemeliyyatlari_Esas",
            show: true,
            order: 23,
        },


        {
            id: "tesnifatkodununkateqoriyasi_",
            title: "Təsnifat kodunun kateqoriyası",
            href: "tesnifatkodununkateqoriyasi_",
            show: true,
            order: 24,
        },


        {
            id: "vezifeler_Esas",
            title: "Vəzifələr",
            href: "vezifeler_Esas",
            show: true,
            order: 25,
        },


        {
            id: "bolme_",
            title: "Bölmə",
            href: "bolme_",
            show: true,
            order: 26,
        },


        {
            id: "filiallar_",
            title: "Filiallar",
            href: "filiallar_",
            show: true,
            order: 27,
        },


        {
            id: "fealiyyetistiqameti_Esas",
            title: "Fəaliyyət istiqaməti",
            href: "fealiyyetistiqameti_Esas",
            show: true,
            order: 28,
        },


        {
            id: "kassalar_Esas",
            title: "Kassalar",
            href: "kassalar_Esas",
            show: true,
            order: 29,
        },


        {
            id: "muessise_Umumimelumat",
            title: "Müəssisə",
            href: "muessise_Umumimelumat",
            show: true,
            order: 30,
        },


        {
            id: "catalog69c9533c035ef67479d606c9_Esas",
            title: "Mühasibat uçotunun hesablarının planı",
            href: "catalog69c9533c035ef67479d606c9_Esas",
            show: true,
            order: 31,
        },


        {
            id: "catalog69c965fb035ef67479d606ca_Esas",
            title: "Müəssisənin uçot siyasəti",
            href: "catalog69c965fb035ef67479d606ca_Esas",
            show: true,
            order: 32,
        },


        {
            id: "senedlerintesdiqlenmesimarsrutu_ModalForm",
            title: "Sənədlərin təsdiqlənməsi marşrutu",
            href: "senedlerintesdiqlenmesimarsrutu_ModalForm",
            show: true,
            order: 33,
        },


        {
            id: "valyutalar_Esas",
            title: "Valyutalar",
            href: "valyutalar_Esas",
            show: true,
            order: 34,
        },


        {
            id: "bankhesablari_Esas",
            title: "Bank hesabları",
            href: "bankhesablari_Esas",
            show: true,
            order: 35,
        },


        {
            id: "imzahuququolanSexsler_Esas",
            title: "İmza hüququ olan Şəxslər",
            href: "imzahuququolanSexsler_Esas",
            show: true,
            order: 36,
        },


        {
            id: "kontragentler_Umumimelumat",
            title: "Kontragentlər",
            href: "kontragentler_Umumimelumat",
            show: true,
            order: 37,
        },

];

    const allNavigationLinks = [...generatorLinks, ...navigationLinks];

    const { alwaysOpen } = useLayoutStore();
    const { user } = useAuthStore();

    const { addTab } = useTabStore();

    const navigate = useNavigate();
    const location = useLocation();

    const handleNavClick = (item: NavigationItem | any) => {
        if (item.href === '/') {
            setSubMenuOpen(null);
            navigate('/');
            return;
        }

        addTab({
            id: item.id || item.href,
            label: item.title,
            path: item.href,
        });

        navigate(item.href);
        setSubMenuOpen(null);
    };

    const filterRoutesByRole = (routes: NavigationItem[], userRole: UserRole): NavigationItem[] => {
        return routes
            .filter((route) => {
                if (!route.roles || route.roles.length === 0) return true;
                if (userRole === 4 || userRole === 5) return true;
                return route.roles.includes(userRole);
            })
            .map((route) => ({
                ...route,
                subLinks: route.subLinks ? filterRoutesByRole(route.subLinks, userRole) : undefined,
            }))
            .filter((route) => route.show !== false);
    };

    const filteredNavigationLinks = filterRoutesByRole(allNavigationLinks, user.userRole);

    const toggleSubMenu = (itemHref: string) => {
        setSubMenuOpen((prev) => (prev === itemHref ? null : itemHref));
    };

    useEffect(() => {
        if (open) {
            setSubMenuOpen(null);
            return;
        }

        const activeParent = filteredNavigationLinks.find((item) =>
            item.subLinks?.some((sub) => sub.href === location.pathname)
        );

        setSubMenuOpen(activeParent ? activeParent.href : null);
    }, [location.pathname, open]);

    const subMenu = (item: NavigationItem) => {
        const isOpen = subMenuOpen === item.href;
        const hasActiveChild = item.subLinks?.some((sub) => sub.href === location.pathname);

        return (
            <div className={cls(styles.subMenu, isOpen && styles.open)}>
                <button
                    className={cls(styles.subMenuBtn, (isOpen || hasActiveChild) && styles.parentActive)}
                    onClick={() => toggleSubMenu(item.href)}
                >
                    <span>
                        <IconComponent link={item} />
                        <LinkLabel title={item.title} />
                    </span>

                    {item?.subLinks?.length > 0 && (
                        <div className={cls(styles.subMenuArrow, (isOpen || hasActiveChild) && styles.parentActive)}>
                            <DirectionDownIcon />
                        </div>
                    )}
                </button>

                <div className={cls(styles.subMenuItems, isOpen && styles.active)}>
                    <ul className={styles.subMenuList}>
                        {item.subLinks?.map((subLink, idx) => (
                            <li key={`${item.href}-${subLink.href}-${idx}`} className={styles.subMenuItem}>
                                <NavLink
                                    to={subLink.href}
                                    className={({ isActive }) =>
                                        cls(styles.sidebarSubLink, isActive && styles.subLinkActive)
                                    }
                                    end
                                    onClick={() => {
                                        handleNavClick(subLink);
                                        setSubMenuOpen(item.href);
                                    }}
                                >
                                    <LinkLabel title={item.title} />
                                </NavLink>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        );
    };

    const pinnedToggleSubMenu = (itemHref: string, navigateToPage = false) => {
        setSubMenuOpen((prev) => (prev === itemHref ? null : itemHref));
        if (navigateToPage) navigate(itemHref);
    };

    const sidebar = (
        <ul className={styles.sidebar}>
            {filteredNavigationLinks.map((item, idx) => (
                <li className={styles.sidebarItem} key={`${item.title}-${item.href}-${idx}`}>
                    {item.subLinks?.length ? (
                        subMenu(item)
                    ) : item.disabled ? (
                        <div className={styles.sidebarLink}>
                            <IconComponent link={item} />
                            <LinkLabel title={item.title} />
                        </div>
                    ) : (
                        <NavLink
                            to={item.href}
                            className={({ isActive }) => cls(styles.sidebarLink, isActive && styles.linkActive)}
                            onClick={() => handleNavClick(item)}
                        >
                            <IconComponent link={item} />
                            <LinkLabel title={item.title} />
                        </NavLink>
                    )}
                </li>
            ))}
        </ul>
    );

    return (
        <>
            {alwaysOpen ? (
                <div className={styles.sidebarWrapper}>{sidebar}</div>
            ) : open ? (
                <div className={styles.sidebarPinnedWrapper}>
                    <Sidebar_Content_Pinned
                        {...{
                            subMenuOpen,
                            setSubMenuOpen,
                            toggleSubMenu: pinnedToggleSubMenu,
                        }}
                    />
                </div>
            ) : (
                <div className={styles.sidebarWrapper}>{sidebar}</div>
            )}
        </>
    );
};

export default Sidebar;
