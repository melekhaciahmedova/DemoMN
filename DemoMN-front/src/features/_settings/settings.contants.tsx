import { UserRole } from '@/shared/constants/enums';
import {
    CardIcon,
    ChartIcon,
    FilterIcon1,
    FontSizeIcon,
    GridIcon,
    HomeIcon,
    MenuCompanyIcon,
    MoneyBagIcon,
    PaintBucketIcon,
    SettingIcon,
    TruckIcon,
    UserSidebarIcon,
} from '@/shared/icons';

import { LayoutState } from './layout/layout.store';
import { SETTINGS_URL } from './settings.config';
import { Theme } from './theme/theme.store';
import { ViewAndContentState } from './view-and-content/view-and-content.store';

export type NavigationItem = {
    id?: string;
    href: string;
    title: string;
    icon?: React.FC<React.SVGProps<SVGSVGElement>>;
    subLinks?: NavigationItem[];
    roles?: UserRole[];
    permissionKey?: string[];
    show?: boolean;
};

export const iconMap: Record<string, React.FC<React.SVGProps<SVGSVGElement>>> = {
    home: HomeIcon,
    budget: ChartIcon,
    hr: UserSidebarIcon,
    assets: TruckIcon,
    salary: CardIcon,
    government: MoneyBagIcon,
    accounting: MenuCompanyIcon,
    nsm: SettingIcon,
    crm: ChartIcon,
};

export const getIconById = (id?: string) => {
    return id ? iconMap[id] : undefined;
};

export const SettingsNavigationLinks = [
    {
        href: '/' + SETTINGS_URL.interfaceSettings(),
        title: 'İnterfeys tənzimləmələri',
        Icon: <GridIcon width={14} height={14} />,
    },
    {
        href: '/' + SETTINGS_URL?.visualSettings(),
        title: 'Vizual tənzimləmələr',
        Icon: <PaintBucketIcon width={14} height={14} />,
    },
    {
        href: '/' + SETTINGS_URL.typography(),
        title: 'Mətn',
        Icon: <FontSizeIcon width={14} height={14} />,
    },
    {
        href: '/' + SETTINGS_URL.personalizationMenu(),
        title: 'Fərdiləşdirmə menyusu',
        Icon: <FilterIcon1 width={14} height={14} />,
    },
];

export const DefaultThemes: Theme[] = [
    {
        name: 'Default',
        id: '1',
        isSystemDefault: true,
        primary: {
            50: '#E8E9ED',
            100: '#C5CFE3',
            200: '#9EA5B5',
            300: '#6D798F',
            400: '#3D4C6A',
            500: '#0C1F45',
            600: '#0A1937',
            700: '#071329',
            800: '#04153E',
            900: '#050C1C',
        },
        secondary: {
            50: 'ffffff',
            100: '#ffffff',
            200: '#ffffff',
            300: '#ffffff',
            400: '#ffffff',
            500: '#ecedee',
            600: '#abb0b5',
            700: '#5b6167',
            800: '#484c51',
            900: '#292b2e',
        },
        yellow: {
            50: 'FDFAF3',
            100: '#fdf4e0',
            200: '#fbeac1',
            300: '#F9DFA1',
            400: '#F7D582',
            500: '#FFBB00',
            600: '#CAA549',
            700: '#967B38',
            800: '#655225',
            900: '#312814',
        },
        neutral: {
            50: '#fbfbfb',
            100: '#f3f3f3',
            150: '#ebebeb',
            200: '#cccccc',
            250: '#bfbfbf',
            300: '#b2b2b2',
            350: '#a6a6a6',
            400: '#999999',
            450: '#8c8c8c',
            500: '#808080',
            550: '#737373',
            600: '#666666',
            650: '#595959',
            700: '#4d4d4d',
            750: '#404040',
            800: '#333333',
            850: '#262626',
            900: '#1a1a1a',
            950: '#202020',
            1000: '#0d0d0d',
        },
        green: {
            50: '#E8FCF1',
            100: '#d7f3e3',
            200: '#afe6c7',
            300: '#88daaa',
            400: '#60cd8e',
            500: '#00C274',
            600: '#2d9a5b',
            700: '#227444',
            800: '#164d2e',
            900: '#0b2717',
        },

        blue: {
            50: '#E8F3FC',
            100: '#d6e6f4',
            200: '#adcde9',
            300: '#83b5de',
            400: '#5a9cd3',
            500: '#007BE2',
            600: '#2769a0',
            700: '#1d4f78',
            800: '#143450',
            900: '#0a1a28',
        },

        red: {
            50: '#FDEAE9',
            100: '#fdd9d7',
            200: '#fbb4af',
            300: '#f88e86',
            400: '#f6695e',
            500: '#F31100',
            600: '#c3362b',
            700: '#922820',
            800: '#621b16',
            900: '#310d0b',
        },

        white: {
            50: '#ffffff80',
            12: '#ffffff1f',
        },
        black: {
            50: '#00000080',
            12: '#0000001f',
        },
    },
];

export const PermissionSizes = {
    fontSize: {
        min: '14px',
        max: '20px',
    },

    letterSpacing: {
        min: '-0.04em',
        max: '0.3em',
    },
} as const;

export type SidebarSizeOption = 'small' | 'normal' | 'large';
export type NavbarSizeOption = 'small' | 'normal' | 'large';

export interface TypographyState {
    fontSize: string;
    letterSpacing: string;
    highlightLinks: boolean;
    highlightTitles: boolean;
}

export interface SizesState {
    sidebarSize: SidebarSizeOption;
    navbarSize: NavbarSizeOption;
}

export const DefaultSizes = {
    sidebarSize: 'normal',
    navbarSize: 'normal',
    fontSize: '16px',
    letterSpacing: '0.00em',
    highlightLinks: false,
    highlightTitles: false,
};

type CursorSizeState = {
    cursorSize: number;
    minSize: number;
    maxSize: number;
    step: number;
};

export const DefaultAlign: ViewAndContentState & CursorSizeState = {
    cursorVariant: 'default',
    cursorSize: 16,
    minSize: 16,
    maxSize: 32,
    step: 4,
};

export const DefaultLayoutNavbar: Omit<LayoutState, 'mode'> = {
    position: 'left',
    pinned: false,
    openWithButton: true,
    openWithHover: false,
    alwaysOpen: false,
    zoom: 'normal',
};
