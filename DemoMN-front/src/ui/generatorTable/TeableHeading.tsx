import React from 'react';

import S_Button from '../button';
import type { TableFooterProps } from './types';

export const TableHeading: React.FC<TableFooterProps> = ({ onAddRow }) => {
    return (
        <div className="tableHeading">
            <S_Button
                onClick={(e) => {
                    e.stopPropagation();
                    onAddRow?.();
                }}
            >
                Əlavə etmək
            </S_Button>
        </div>
    );
};
