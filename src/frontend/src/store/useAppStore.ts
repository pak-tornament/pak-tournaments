import type { Match, Transaction, UserProfile } from "@/types";
import { create } from "zustand";

interface AppState {
  currentUser: UserProfile | null;
  walletBalance: number;
  isAuthenticated: boolean;
  isLoadingUser: boolean;
  myMatches: Match[];
  transactions: Transaction[];
  setCurrentUser: (user: UserProfile | null) => void;
  setWalletBalance: (balance: number) => void;
  setIsAuthenticated: (auth: boolean) => void;
  setIsLoadingUser: (loading: boolean) => void;
  setMyMatches: (matches: Match[]) => void;
  setTransactions: (transactions: Transaction[]) => void;
  reset: () => void;
}

export const useAppStore = create<AppState>((set) => ({
  currentUser: null,
  walletBalance: 0,
  isAuthenticated: false,
  isLoadingUser: true,
  myMatches: [],
  transactions: [],
  setCurrentUser: (user) => set({ currentUser: user }),
  setWalletBalance: (balance) => set({ walletBalance: balance }),
  setIsAuthenticated: (auth) => set({ isAuthenticated: auth }),
  setIsLoadingUser: (loading) => set({ isLoadingUser: loading }),
  setMyMatches: (matches) => set({ myMatches: matches }),
  setTransactions: (transactions) => set({ transactions }),
  reset: () =>
    set({
      currentUser: null,
      walletBalance: 0,
      isAuthenticated: false,
      myMatches: [],
      transactions: [],
    }),
}));
