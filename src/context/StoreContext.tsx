"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { ProductRow } from "@/types/store";

export interface CartItem {
  productId: number;
  slug: string;
  nameFa: string;
  nameEn: string;
  nameAr: string;
  brandName: string;
  image: string;
  variantId: string;
  variantLabelFa: string;
  variantLabelEn: string;
  variantLabelAr: string;
  unitPrice: number;
  quantity: number;
}

export interface DemoUser {
  name: string;
  phone: string;
  role: string;
}

interface StoreContextValue {
  cart: CartItem[];
  wishlist: ProductRow[];
  cartCount: number;
  cartSubtotal: number;
  cartOpen: boolean;
  setCartOpen: (v: boolean) => void;
  searchOpen: boolean;
  setSearchOpen: (v: boolean) => void;
  quickViewProduct: ProductRow | null;
  setQuickViewProduct: (p: ProductRow | null) => void;
  addToCart: (product: ProductRow, variantId?: string, qty?: number) => void;
  updateQty: (productId: number, variantId: string, qty: number) => void;
  removeFromCart: (productId: number, variantId: string) => void;
  clearCart: () => void;
  toggleWishlist: (product: ProductRow) => void;
  isWishlisted: (productId: number) => boolean;
  user: DemoUser | null;
  signInDemo: (name: string, phone: string) => void;
  signOutDemo: () => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const CART_KEY = "alobisim-cart";
const WISH_KEY = "alobisim-wishlist";
const USER_KEY = "alobisim-demo-user";

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<ProductRow[]>([]);
  const [user, setUser] = useState<DemoUser | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<ProductRow | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const c = localStorage.getItem(CART_KEY);
      if (c) setCart(JSON.parse(c));
      const w = localStorage.getItem(WISH_KEY);
      if (w) setWishlist(JSON.parse(w));
      const u = localStorage.getItem(USER_KEY);
      if (u) setUser(JSON.parse(u));
    } catch {
      // ignore parse errors
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {
      // ignore
    }
  }, [cart, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(WISH_KEY, JSON.stringify(wishlist));
    } catch {
      // ignore
    }
  }, [wishlist, hydrated]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const addToCart = useCallback(
    (product: ProductRow, variantId?: string, qty = 1) => {
      const variants = product.variantsJson || [];
      const chosen =
        variants.find((v) => v.id === variantId) ||
        variants[0] || {
          id: "std",
          labelFa: "نسخه استاندارد",
          labelEn: "Standard Kit",
          labelAr: "النسخة القياسية",
          priceDelta: 0,
        };

      const unitPrice = product.price + (chosen.priceDelta || 0);

      setCart((prev) => {
        const idx = prev.findIndex(
          (i) => i.productId === product.id && i.variantId === chosen.id
        );
        if (idx >= 0) {
          const copy = [...prev];
          copy[idx] = { ...copy[idx], quantity: copy[idx].quantity + qty };
          return copy;
        }
        return [
          ...prev,
          {
            productId: product.id,
            slug: product.slug,
            nameFa: product.nameFa,
            nameEn: product.nameEn,
            nameAr: product.nameAr,
            brandName: product.brandName,
            image: product.imagePrimary,
            variantId: chosen.id,
            variantLabelFa: chosen.labelFa,
            variantLabelEn: chosen.labelEn,
            variantLabelAr: chosen.labelAr,
            unitPrice,
            quantity: qty,
          },
        ];
      });
    },
    []
  );

  const updateQty = useCallback((productId: number, variantId: string, qty: number) => {
    setCart((prev) => {
      if (qty <= 0) {
        return prev.filter((i) => !(i.productId === productId && i.variantId === variantId));
      }
      return prev.map((i) =>
        i.productId === productId && i.variantId === variantId
          ? { ...i, quantity: qty }
          : i
      );
    });
  }, []);

  const removeFromCart = useCallback((productId: number, variantId: string) => {
    setCart((prev) =>
      prev.filter((i) => !(i.productId === productId && i.variantId === variantId))
    );
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const toggleWishlist = useCallback((product: ProductRow) => {
    setWishlist((prev) => {
      const exists = prev.some((p) => p.id === product.id);
      if (exists) return prev.filter((p) => p.id !== product.id);
      return [product, ...prev];
    });
  }, []);

  const isWishlisted = useCallback(
    (productId: number) => wishlist.some((p) => p.id === productId),
    [wishlist]
  );

  const signInDemo = useCallback((name: string, phone: string) => {
    const profile: DemoUser = {
      name: name.trim(),
      phone: phone.trim(),
      role: "Fleet Operator",
    };
    setUser(profile);
    try {
      localStorage.setItem(USER_KEY, JSON.stringify(profile));
    } catch {
      // ignore
    }
  }, []);

  const signOutDemo = useCallback(() => {
    setUser(null);
    try {
      localStorage.removeItem(USER_KEY);
    } catch {
      // ignore
    }
  }, []);

  const cartCount = useMemo(
    () => cart.reduce((acc, item) => acc + item.quantity, 0),
    [cart]
  );

  const cartSubtotal = useMemo(
    () => cart.reduce((acc, item) => acc + item.unitPrice * item.quantity, 0),
    [cart]
  );

  const value = useMemo<StoreContextValue>(
    () => ({
      cart,
      wishlist,
      cartCount,
      cartSubtotal,
      cartOpen,
      setCartOpen,
      searchOpen,
      setSearchOpen,
      quickViewProduct,
      setQuickViewProduct,
      addToCart,
      updateQty,
      removeFromCart,
      clearCart,
      toggleWishlist,
      isWishlisted,
      user,
      signInDemo,
      signOutDemo,
    }),
    [
      cart,
      wishlist,
      cartCount,
      cartSubtotal,
      cartOpen,
      searchOpen,
      quickViewProduct,
      addToCart,
      updateQty,
      removeFromCart,
      clearCart,
      toggleWishlist,
      isWishlisted,
      user,
      signInDemo,
      signOutDemo,
    ]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}
