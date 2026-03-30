import { FC, ReactNode } from 'react';

import styles from './form.module.css';

interface FormGridProps {
    children: ReactNode;
}

const FormGrid: FC<FormGridProps> = ({ children }) => {
    return <div className={styles.grid}>{children}</div>;
};

export default FormGrid;
