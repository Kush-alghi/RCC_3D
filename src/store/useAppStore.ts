import { create } from 'zustand';

export interface StructuralMember {
  id: string;
  type: 'footing' | 'column' | 'beam' | 'slab' | 'stair';
  label: string;
  description: string;
  subTitle: string;
  steps: string[];
  code: string;
}

interface AppState {
  selectedMember: StructuralMember | null;
  setSelectedMember: (member: StructuralMember | null) => void;
  resetSelection: () => void;
  activeFilter: string;
  setActiveFilter: (filter: string) => void;
  isExploded: boolean;
  setIsExploded: (exploded: boolean) => void;
  toggleExplode: () => void;
  resetAll: () => void;
}

export const useAppStore = create<AppState>((set) => ({
  selectedMember: null,
  setSelectedMember: (member) => set({ selectedMember: member }),
  resetSelection: () => set({ selectedMember: null }),
  activeFilter: 'All',
  setActiveFilter: (filter) => set({ activeFilter: filter }),
  isExploded: false,
  setIsExploded: (exploded) => set({ isExploded: exploded }),
  toggleExplode: () => set((state) => ({ isExploded: !state.isExploded })),
  resetAll: () => set({ selectedMember: null, activeFilter: 'All', isExploded: false }),
}));
