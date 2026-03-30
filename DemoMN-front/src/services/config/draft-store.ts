import { create } from 'zustand';

interface DraftState {
    drafts: Record<string, any>;
    setDraft: (id: string, data: any) => void;
    getDraft: (id: string) => any;
}

export const useEnterpriseDraftStore = create<DraftState>((set, get) => ({
    drafts: {},

    setDraft: (id, data) =>
        set((state) => ({
            drafts: { ...state.drafts, [id]: data },
        })),

    getDraft: (id) => get().drafts[id],
}));
