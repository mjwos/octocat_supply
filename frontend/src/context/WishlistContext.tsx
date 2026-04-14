/* eslint-disable react-refresh/only-export-components */
import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { type WishlistItem, toWishlistItem } from "../types/product";

const WISHLIST_STORAGE_KEY = "octocat-wishlist-items";

type WishlistContextType = {
  items: WishlistItem[];
  isWishlisted: (productId: number) => boolean;
  toggleWishlist: (product: WishlistItem) => void;
  removeFromWishlist: (productId: number) => void;
  clearWishlist: () => void;
};

const WishlistContext = createContext<WishlistContextType | null>(null);

function isWishlistItem(value: unknown): value is WishlistItem {
  if (!value || typeof value !== "object") {
    return false;
  }

  const item = value as Partial<WishlistItem>;

  return (
    typeof item.productId === "number" &&
    typeof item.name === "string" &&
    typeof item.description === "string" &&
    typeof item.price === "number" &&
    typeof item.imgName === "string" &&
    (item.discount === undefined || typeof item.discount === "number")
  );
}

function loadWishlistItems(): WishlistItem[] {
  const storedValue = localStorage.getItem(WISHLIST_STORAGE_KEY);

  if (!storedValue) {
    return [];
  }

  try {
    const parsedValue = JSON.parse(storedValue);

    if (!Array.isArray(parsedValue)) {
      return [];
    }

    return parsedValue.filter(isWishlistItem).map(toWishlistItem);
  } catch {
    return [];
  }
}

export function WishlistProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<WishlistItem[]>(loadWishlistItems);

  useEffect(() => {
    localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const value: WishlistContextType = {
    items,
    isWishlisted: (productId: number) =>
      items.some((item) => item.productId === productId),
    toggleWishlist: (product: WishlistItem) => {
      const nextItem = toWishlistItem(product);

      setItems((currentItems) => {
        if (
          currentItems.some((item) => item.productId === nextItem.productId)
        ) {
          return currentItems.filter(
            (item) => item.productId !== nextItem.productId,
          );
        }

        return [nextItem, ...currentItems];
      });
    },
    removeFromWishlist: (productId: number) => {
      setItems((currentItems) =>
        currentItems.filter((item) => item.productId !== productId),
      );
    },
    clearWishlist: () => {
      setItems([]);
    },
  };

  return (
    <WishlistContext.Provider value={value}>
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const context = useContext(WishlistContext);

  if (!context) {
    throw new Error("useWishlist must be used within a WishlistProvider");
  }

  return context;
}

export { WISHLIST_STORAGE_KEY };
