import type { Meta, StoryObj } from '@storybook/react';

import ActionPanel from './';

const meta: Meta<typeof ActionPanel> = {
    title: 'UI/ActionPanel',
    component: ActionPanel,
    tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof ActionPanel>;

export const Query: Story = {
    args: {
        rows: [
            {
                type: 'query',

                writeAndClose: true,
                write: true,
                createFrom: true,
                copy: true,
                history: true,
                files: true,
                relatedFiles: true,
                print: true,
                reports: true,
            },
        ],
    },
};

export const Document: Story = {
    args: {
        rows: [
            {
                type: 'document',

                confirmAndClose: true,
                write: true,
                confirm: true,
                createFrom: true,
                history: true,
                dktt: true,
                files: true,
                relatedFiles: true,
                print: true,
                reports: true,
            },
        ],
    },
};

export const Journal: Story = {
    args: {
        rows: [
            {
                type: 'journal',

                create: true,
                copy: true,
                interval: true,
                createFrom: true,
                history: true,
                files: true,
                relatedFiles: true,
                print: true,
                dktt: true,
                reports: true,
                refresh: true,
            },
        ],
    },
};
