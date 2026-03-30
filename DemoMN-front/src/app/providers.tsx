import { PropsWithChildren } from 'react';

import SettingsProvider from '@/features/_settings/settings.providers';

import { composeProviders } from '@/shared/utils';

import { ConfirmProvider } from '@/ui/dialog/confirm';

const CombinedProviders = composeProviders([ConfirmProvider, ...SettingsProvider]);

const Providers = ({ children }: PropsWithChildren) => {
    return <CombinedProviders>{children}</CombinedProviders>;
};

export default Providers;
