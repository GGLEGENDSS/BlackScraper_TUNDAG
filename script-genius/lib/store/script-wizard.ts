import { create } from 'zustand';
import { Entity, ScriptDestination, ScriptMode, ScriptStyle, SpoilerMode } from '@/lib/types/database';

interface ScriptWizardState {
    destination: ScriptDestination;
    mode: ScriptMode;
    language: 'PT-BR' | 'EN';

    selectedEntity: Entity | null;

    style: ScriptStyle;
    durationTarget: number; // in seconds
    isPlaylist: boolean;
    spoilerMode: SpoilerMode;
    spoilerChapter: number | null;

    internalSourceText: string;
    internalSourceType: 'paste' | 'file' | 'blocks' | null;

    setDestination: (dest: ScriptDestination) => void;
    setMode: (mode: ScriptMode) => void;
    setLanguage: (lang: 'PT-BR' | 'EN') => void;
    setSelectedEntity: (entity: Entity | null) => void;
    setConfig: (config: Partial<Pick<ScriptWizardState, 'style' | 'durationTarget' | 'isPlaylist' | 'spoilerMode' | 'spoilerChapter'>>) => void;
    setInternalSource: (type: 'paste' | 'file' | 'blocks', content: string) => void;

    reset: () => void;
}

export const useScriptWizard = create<ScriptWizardState>((set) => ({
    destination: 'youtube', // Default
    mode: 'curiosidades', // Default
    language: 'PT-BR',

    selectedEntity: null,

    style: 'documentario',
    durationTarget: 600, // 10 min default
    isPlaylist: true,
    spoilerMode: 'off',
    spoilerChapter: null,

    internalSourceText: '',
    internalSourceType: null,

    setDestination: (destination) => set({ destination }),
    setMode: (mode) => set({ mode }),
    setLanguage: (language) => set({ language }),
    setSelectedEntity: (selectedEntity) => set({ selectedEntity }),
    setConfig: (config) => set((state) => ({ ...state, ...config })),
    setInternalSource: (type, content) => set({ internalSourceType: type, internalSourceText: content }),

    reset: () => set({
        destination: 'youtube',
        mode: 'curiosidades',
        language: 'PT-BR',
        selectedEntity: null,
        style: 'documentario',
        durationTarget: 600,
        isPlaylist: true,
        spoilerMode: 'off',
        spoilerChapter: null,
        internalSourceText: '',
        internalSourceType: null
    }),
}));
