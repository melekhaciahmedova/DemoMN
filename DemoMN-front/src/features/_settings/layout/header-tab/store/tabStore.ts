import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

export interface TabItem {
    id: string;
    label: string;
    path: string;
}

interface TabState {
    tabs: TabItem[];
    activeTabId: string | null;
    tabHistory: string[];
    historyIndex: number;
    addTab: (tab: TabItem) => void;
    removeTab: (id: string) => void;
    setActiveTab: (id: string) => void;
    navigateBack: () => string | null;
    navigateForward: () => string | null;
    canGoBack: () => boolean;
    canGoForward: () => boolean;
}

export const useTabStore = create<TabState>()(
    persist(
        (set, get) => ({
            tabs: [],
            activeTabId: null,
            tabHistory: [],
            historyIndex: -1,

            addTab: (tab) =>
                set((state) => {
                    const exists = state.tabs.find((t) => t.id === tab.id);

                    const newHistory = state.tabHistory.slice(0, state.historyIndex + 1);
                    newHistory.push(tab.id);

                    return {
                        tabs: exists ? state.tabs : [...state.tabs, tab],
                        activeTabId: tab.id,
                        tabHistory: newHistory,
                        historyIndex: newHistory.length - 1,
                    };
                }),

            removeTab: (id) =>
                set((state) => {
                    const newTabs = state.tabs.filter((t) => t.id !== id);
                    const isActive = state.activeTabId === id;

                    const newHistory = state.tabHistory.filter((hId) => hId !== id);

                    let newIndex = state.historyIndex;
                    const removedBeforeOrAt = state.tabHistory
                        .slice(0, state.historyIndex + 1)
                        .filter((hId) => hId === id).length;

                    newIndex = Math.max(-1, state.historyIndex - removedBeforeOrAt);
                    newIndex = Math.min(newIndex, newHistory.length - 1);

                    return {
                        tabs: newTabs,
                        activeTabId: isActive ? (newTabs[0]?.id ?? null) : state.activeTabId,
                        tabHistory: newHistory,
                        historyIndex: newIndex,
                    };
                }),

            setActiveTab: (id) => set({ activeTabId: id }),

            navigateBack: () => {
                const { tabHistory, historyIndex } = get();
                if (historyIndex <= 0) return null;

                const newIndex = historyIndex - 1;
                const targetId = tabHistory[newIndex];

                set({ historyIndex: newIndex, activeTabId: targetId });
                return targetId;
            },

            navigateForward: () => {
                const { tabHistory, historyIndex } = get();
                if (historyIndex >= tabHistory.length - 1) return null;

                const newIndex = historyIndex + 1;
                const targetId = tabHistory[newIndex];

                set({ historyIndex: newIndex, activeTabId: targetId });
                return targetId;
            },

            canGoBack: () => {
                const { historyIndex } = get();
                return historyIndex > 0;
            },

            canGoForward: () => {
                const { tabHistory, historyIndex } = get();
                return historyIndex < tabHistory.length - 1;
            },
        }),
        {
            name: 'tab-storage',
            storage: createJSONStorage(() => sessionStorage),
        }
    )
);
