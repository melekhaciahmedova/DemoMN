import React from 'react';

import {
    CalculatorIcon,
    OftenAttachIcon,
    OftenChangeIcon,
    OftenCopyIcon,
    OftenDktkIcon,
    OftenPhoneIcon,
    OftenPlusIcon,
    OftenSystemIcon,
    OftenUserIcon,
} from '@/shared/icons';

export enum EOftenIconType {
    Calculator = 1,
    Attach = 2,
    Change = 3,
    Copy = 4,
    Dktk = 5,
    Phone = 6,
    Plus = 7,
    User = 8,
    System = 9,
}

type IconProps = {
    className?: string;
    style?: React.CSSProperties;
};

export const renderOftenIcon = (type?: EOftenIconType, props?: IconProps): React.ReactNode => {
    switch (type) {
        case EOftenIconType.Calculator:
            return <CalculatorIcon width={16} height={16} {...props} />;
        case EOftenIconType.Attach:
            return <OftenAttachIcon width={16} height={16} {...props} />;
        case EOftenIconType.Attach:
            return <OftenAttachIcon width={16} height={16} {...props} />;
        case EOftenIconType.Change:
            return <OftenChangeIcon width={16} height={16} {...props} />;
        case EOftenIconType.Copy:
            return <OftenCopyIcon width={16} height={16} {...props} />;
        case EOftenIconType.Dktk:
            return <OftenDktkIcon width={16} height={16} {...props} />;
        case EOftenIconType.Phone:
            return <OftenPhoneIcon width={16} height={16} {...props} />;
        case EOftenIconType.Plus:
            return <OftenPlusIcon width={16} height={16} {...props} />;
        case EOftenIconType.User:
            return <OftenUserIcon width={16} height={16} {...props} />;
        case EOftenIconType.System:
            return <OftenSystemIcon width={16} height={16} {...props} />;
        default:
            return null;
    }
};

export const oftenIconOptions = [
    {
        value: EOftenIconType.Calculator,
        label: (
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                {renderOftenIcon(EOftenIconType.Calculator)}
            </div>
        ),
    },
    {
        value: EOftenIconType.Attach,
        label: (
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                {renderOftenIcon(EOftenIconType.Attach)}
            </div>
        ),
    },
    {
        value: EOftenIconType.Change,
        label: (
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                {renderOftenIcon(EOftenIconType.Change)}
            </div>
        ),
    },
    {
        value: EOftenIconType.Copy,
        label: (
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>{renderOftenIcon(EOftenIconType.Copy)}</div>
        ),
    },
    {
        value: EOftenIconType.Dktk,
        label: (
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>{renderOftenIcon(EOftenIconType.Dktk)}</div>
        ),
    },
    {
        value: EOftenIconType.Phone,
        label: (
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>{renderOftenIcon(EOftenIconType.Phone)}</div>
        ),
    },
    {
        value: EOftenIconType.Plus,
        label: (
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>{renderOftenIcon(EOftenIconType.Plus)}</div>
        ),
    },
    {
        value: EOftenIconType.User,
        label: (
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>{renderOftenIcon(EOftenIconType.User)}</div>
        ),
    },
    {
        value: EOftenIconType.System,
        label: (
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                {renderOftenIcon(EOftenIconType.System)}
            </div>
        ),
    },
];
