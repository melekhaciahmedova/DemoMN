import { createRoot } from 'react-dom/client';

import App from './app';
import { TableConfigProvider } from './ui/table/tableConfigContext';

createRoot(document.getElementById('root')!).render(
    <TableConfigProvider>
        <App />
    </TableConfigProvider>
);
