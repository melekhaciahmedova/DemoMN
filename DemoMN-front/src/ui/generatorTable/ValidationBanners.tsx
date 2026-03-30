import React from 'react';

import { IconWarning } from './Icons';
import type { ValidationBannersProps } from './types';

export const ValidationBanners: React.FC<ValidationBannersProps> = ({ hasErrors, isDuplicate, rows, config }) => {
    const minRows = config.minRows || 1;
    const belowMin = rows.length < minRows;

    if (!hasErrors && !isDuplicate && !belowMin) return null;

    return (
        <div className="validationBanners">
            {hasErrors && (
                <div className="validationBanner">
                    <IconWarning />
                    Bəzi sahələrdə xəta var — zəhmət olmasa düzəliş edin.
                </div>
            )}

            {isDuplicate && (
                <div className="validationBanner">
                    <IconWarning />
                    Eyni məzmunlu sətir mövcuddur —&nbsp;
                    <strong>Row duplication restriction</strong>&nbsp;aktiv.
                </div>
            )}

            {belowMin && (
                <div className="validationBanner">
                    <IconWarning />
                    Minimum&nbsp;<strong>{minRows}</strong>&nbsp;sətir tələb olunur &nbsp;(hal-hazırda: {rows.length}).
                </div>
            )}
        </div>
    );
};
