import { create } from 'zustand';

interface ResumeModalStore {
  open: boolean;
  setOpen: (open: boolean) => void;
}

export const useResumeModal = create<ResumeModalStore>((set) => ({
  open: false,
  setOpen: (open) => set({ open }),
}));
