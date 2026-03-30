import React from 'react';

import { LeftIcon, RightIcon } from '@/shared/icons';

import { S_Button } from '@/ui';
import S_Tab from '@/ui/tab';

import styles from './style.module.css';

interface STabNavProps {
    onBack?: () => void;
    onForward?: () => void;
    backDisabled?: boolean;
    forwardDisabled?: boolean;
}

const S_TabNav: React.FC<STabNavProps> = ({ onBack, onForward, backDisabled, forwardDisabled }) => {
    return (
        <>
            <S_Tab>
                <S_Button onClick={onBack} disabled={backDisabled} variant="primary" color="secondary">
                    <LeftIcon />
                </S_Button>

                <S_Button onClick={onForward} disabled={forwardDisabled} variant="primary" color="secondary">
                    <RightIcon />
                </S_Button>
            </S_Tab>
        </>
    );
};

export default S_TabNav;
