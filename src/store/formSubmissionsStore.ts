import { create } from 'zustand';
import { type FormSubmission } from '../types/form';

export type NewFormSubmission = Omit<FormSubmission, 'id' | 'submittedAt'>;

interface FormSubmissionsState {
  submissions: FormSubmission[];
  highlightedId: string | null;
  addSubmission: (submission: NewFormSubmission) => string;
  clearHighlight: () => void;
}

function createSubmissionId(): string {
  return crypto.randomUUID();
}

export const useFormSubmissionsStore = create<FormSubmissionsState>((set) => ({
  submissions: [],
  highlightedId: null,

  addSubmission: (submission): string => {
    const id = createSubmissionId();
    const entry: FormSubmission = {
      ...submission,
      id,
      submittedAt: Date.now(),
    };

    set((state) => ({
      submissions: [entry, ...state.submissions],
      highlightedId: id,
    }));

    return id;
  },

  clearHighlight: (): void => {
    set({ highlightedId: null });
  },
}));

export function useSubmissions(): FormSubmission[] {
  return useFormSubmissionsStore((state) => state.submissions);
}

export function useHighlightedSubmissionId(): string | null {
  return useFormSubmissionsStore((state) => state.highlightedId);
}
