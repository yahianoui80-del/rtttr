import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Product } from "@/types";

interface WishlistState {
  items: Product[];
  addItem: (product: Product) => void;
  removeItem: (productId: string) => void;
  toggleItem: (product: Product) => void;
  isInWishlist: (productId: string) => boolean;
  clearWishlist: () => void;
}

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (product: Product) => {
        if (!get().isInWishlist(product._id)) {
          set({ items: [...get().items, product] });
        }
      },
      removeItem: (productId: string) => {
        set({ items: get().items.filter((item) => item._id !== productId) });
      },
      toggleItem: (product: Product) => {
        if (get().isInWishlist(product._id)) {
          get().removeItem(product._id);
        } else {
          get().addItem(product);
        }
      },
      isInWishlist: (productId: string) => {
        return get().items.some((item) => item._id === productId);
      },
      clearWishlist: () => set({ items: [] }),
    }),
    {
      name: "luxe-wishlist",
    }
  )
);
