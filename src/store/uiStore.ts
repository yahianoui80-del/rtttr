import { create } from "zustand";

interface UIState {
  isAuthModalOpen: boolean;
  authMode: "login" | "register";
  isMobileMenuOpen: boolean;
  isSearchOpen: boolean;
  searchQuery: string;
  openAuthModal: (mode?: "login" | "register") => void;
  closeAuthModal: () => void;
  toggleMobileMenu: () => void;
  openSearch: () => void;
  closeSearch: () => void;
  setSearchQuery: (query: string) => void;
}

export const useUIStore = create<UIState>((set) => ({
  isAuthModalOpen: false,
  authMode: "login",
  isMobileMenuOpen: false,
  isSearchOpen: false,
  searchQuery: "",
  openAuthModal: (mode = "login") => set({ isAuthModalOpen: true, authMode: mode }),
  closeAuthModal: () => set({ isAuthModalOpen: false }),
  toggleMobileMenu: () => set((state) => ({ isMobileMenuOpen: !state.isMobileMenuOpen })),
  openSearch: () => set({ isSearchOpen: true }),
  closeSearch: () => set({ isSearchOpen: false }),
  setSearchQuery: (query: string) => set({ searchQuery: query }),
}));
