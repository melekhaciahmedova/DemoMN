import { create } from 'zustand';

import { SidebarMessage } from '@/pages/chat/types/types';

export type SelectedChat = SidebarMessage;

type SelectedChatState = {
    selectedChat: SelectedChat | null;
    setSelectedChat: (chat: SelectedChat) => void;
    clearSelectedChat: () => void;
};

export const useSelectedChatStore = create<SelectedChatState>((set) => ({
    selectedChat: null,
    setSelectedChat: (chat) => set({ selectedChat: chat }),
    clearSelectedChat: () => set({ selectedChat: null }),
}));
