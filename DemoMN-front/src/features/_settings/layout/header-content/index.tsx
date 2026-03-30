import { useState } from 'react';
import { Link, useNavigate } from 'react-router';

import { APP_URLS } from '@/services/config/url.config';

import { useAuthStore } from '@/features/auth/store/authStore';

import {
    AttachmenIcon,
    CloseIcon,
    FileMinusIcon,
    MaximizeIon,
    MenuLineHorizontalIcon,
    MinusHeaderIcon,
    NotifiIcon,
    OutlineStartIcon,
    SearchIcon,
    SettingIcon,
    TimeQuarterIconn,
    XCloseIcon,
} from '@/shared/icons';
import logoSrc from '@/shared/images/logo.png';
import { cls } from '@/shared/utils';

import { S_Avatar, S_Button, S_Input, S_SidePanel } from '@/ui';

import { SETTINGS_URL } from '../../settings.config';
import styles from './header-content.module.css';

const Header_Content = () => {
    const navigate = useNavigate();
    const [isPanelOpen, setIsPanelOpen] = useState(false);

    const [selectedPanel, setSelectedPanel] = useState<'notifications' | 'history' | 'favorites' | 'downloads'>(
        'notifications'
    );
    const { logout } = useAuthStore();
    const handleLogout = () => logout();
    return (
        <>
            <div className={styles.mainHeader}>
                <div className={styles.centralOnTop}>
                    <div className={cls(styles.logo)}>
                        <img src={logoSrc} alt="logo" onClick={() => navigate('/')} />
                        <span onClick={() => navigate('/')}>MN</span>
                    </div>
                </div>

                <ul className={styles.sideNav}>
                    <S_Input
                        placeholder="Axtar"
                        icons={[
                            {
                                node: <SearchIcon width={16} />,
                                position: 'right',
                            },
                        ]}
                    />
                    <li>
                        <S_Button
                            variant="primary"
                            color="secondary"
                            onClick={() => navigate(APP_URLS.notifications())}
                        >
                            <AttachmenIcon width={16} height={16} />
                        </S_Button>
                    </li>
                    <li>
                        <S_Button
                            variant="primary"
                            color="secondary"
                            onClick={() => navigate(APP_URLS.notifications())}
                        >
                            <NotifiIcon width={16} height={16} />
                        </S_Button>
                    </li>
                    <li>
                        <S_Button
                            variant="primary"
                            color="secondary"
                            onClick={() => {
                                setSelectedPanel('history');
                                setIsPanelOpen(!isPanelOpen);
                            }}
                        >
                            <TimeQuarterIconn width={16} height={16} />
                        </S_Button>
                    </li>
                    <li>
                        <S_Button
                            variant="primary"
                            color="secondary"
                            onClick={() => {
                                setSelectedPanel('favorites');
                                setIsPanelOpen(!isPanelOpen);
                            }}
                        >
                            <OutlineStartIcon width={16} height={16} />
                        </S_Button>
                    </li>
                    <li>
                        <S_Button
                            variant="primary"
                            color="secondary"
                            onClick={() => navigate(SETTINGS_URL.interfaceSettings())}
                        >
                            <SettingIcon width={16} height={16} />
                        </S_Button>
                    </li>
                    <li>
                        <S_Button
                            variant="primary"
                            color="secondary"
                            onClick={() => navigate(SETTINGS_URL.interfaceSettings())}
                        >
                            <MenuLineHorizontalIcon width={16} height={16} />
                        </S_Button>
                    </li>
                    <li className={styles.windowControls}>
                        <S_Button variant="primary" color="secondary" aria-label="Minimize">
                            <MinusHeaderIcon width={16} height={16} />
                        </S_Button>

                        <S_Button variant="primary" color="secondary" aria-label="Maximize">
                            <MaximizeIon width={16} height={16} />
                        </S_Button>

                        <S_Button variant="primary" color="secondary" aria-label="Close" onClick={handleLogout}>
                            <XCloseIcon width={16} height={16} />
                        </S_Button>
                    </li>
                </ul>
            </div>

            <S_SidePanel open={isPanelOpen} onOpenChange={setIsPanelOpen} title="">
                Panel
            </S_SidePanel>
        </>
    );
};

export default Header_Content;
