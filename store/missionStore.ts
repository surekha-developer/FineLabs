// store/missionStore.ts
import { create } from "zustand";

interface MissionState {
  quoteIndex: number;
  setQuoteIndex: (index: number) => void;
}

export const useMissionStore = create<MissionState>((set) => ({
  quoteIndex: 0,
  setQuoteIndex: (index) => set({ quoteIndex: index }),
}));