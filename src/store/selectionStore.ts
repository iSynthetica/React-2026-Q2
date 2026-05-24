import { create } from 'zustand';
import { useShallow } from 'zustand/react/shallow';
import { type CharacterListItem } from '../types';

interface SelectionState {
  selectedByUid: Record<string, CharacterListItem>;
  toggleSelected: (item: CharacterListItem) => void;
  clearSelected: () => void;
}

export const useSelectionStore = create<SelectionState>((set) => ({
  selectedByUid: {},

  toggleSelected: (item): void => {
    set((state) => {
      const next = { ...state.selectedByUid };

      if (next[item.uid]) {
        delete next[item.uid];
      } else {
        next[item.uid] = item;
      }

      return { selectedByUid: next };
    });
  },

  clearSelected: (): void => {
    set({ selectedByUid: {} });
  },
}));

export function useSelectedCount(): number {
  return useSelectionStore((state) => Object.keys(state.selectedByUid).length);
}

export function useSelectedItems(): CharacterListItem[] {
  return useSelectionStore(
    useShallow((state) => Object.values(state.selectedByUid))
  );
}

export function useIsSelected(uid: string): boolean {
  return useSelectionStore((state) => uid in state.selectedByUid);
}
