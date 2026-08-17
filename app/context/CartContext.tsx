"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  ReactNode,
} from "react";

export type CartItem = {
  id: number;
  name: string;
  price: number;
  emoji: string;
  quantity: number;
};

type AddToCartProduct = Omit<CartItem, "quantity">;

type CartContextType = {
  cart: CartItem[];
  addToCart: (product: AddToCartProduct) => void;
  removeFromCart: (id: number) => void;
  decreaseQuantity: (id: number) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
};

const CartContext = createContext<
  CartContextType | undefined
>(undefined);

const CART_STORAGE_KEY = "eksikgedik_cart";

function isValidCartItem(
  item: unknown
): item is CartItem {
  if (!item || typeof item !== "object") {
    return false;
  }

  const value = item as Record<string, unknown>;

  return (
    typeof value.id === "number" &&
    typeof value.name === "string" &&
    typeof value.price === "number" &&
    typeof value.emoji === "string" &&
    typeof value.quantity === "number" &&
    value.quantity > 0
  );
}

export function CartProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [loaded, setLoaded] = useState(false);

  /*
   * SAYFA AÇILDIĞINDA SEPETİ YÜKLE
   */
  useEffect(() => {
    try {
      const savedCart =
        localStorage.getItem(CART_STORAGE_KEY);

      if (!savedCart) {
        setLoaded(true);
        return;
      }

      const parsed: unknown = JSON.parse(savedCart);

      if (!Array.isArray(parsed)) {
        localStorage.removeItem(
          CART_STORAGE_KEY
        );

        setLoaded(true);
        return;
      }

      const validCart = parsed.filter(
        isValidCartItem
      );

      setCart(validCart);
    } catch {
      localStorage.removeItem(
        CART_STORAGE_KEY
      );

      setCart([]);
    }

    setLoaded(true);
  }, []);

  /*
   * SEPET DEĞİŞTİĞİNDE LOCALSTORAGE'A KAYDET
   */
  useEffect(() => {
    if (!loaded) {
      return;
    }

    try {
      localStorage.setItem(
        CART_STORAGE_KEY,
        JSON.stringify(cart)
      );
    } catch {
      console.error(
        "Sepet localStorage'a kaydedilemedi."
      );
    }
  }, [cart, loaded]);

  /*
   * ÜRÜN EKLE
   */
  const addToCart = (
    product: AddToCartProduct
  ) => {
    setCart((currentCart) => {
      const existingProduct =
        currentCart.find(
          (item) => item.id === product.id
        );

      if (existingProduct) {
        return currentCart.map((item) =>
          item.id === product.id
            ? {
                ...item,
                quantity:
                  item.quantity + 1,
              }
            : item
        );
      }

      return [
        ...currentCart,
        {
          ...product,
          quantity: 1,
        },
      ];
    });
  };

  /*
   * ÜRÜNÜ TAMAMEN SİL
   */
  const removeFromCart = (id: number) => {
    setCart((currentCart) =>
      currentCart.filter(
        (item) => item.id !== id
      )
    );
  };

  /*
   * ADET AZALT
   */
  const decreaseQuantity = (
    id: number
  ) => {
    setCart((currentCart) =>
      currentCart
        .map((item) => {
          if (item.id !== id) {
            return item;
          }

          return {
            ...item,
            quantity:
              item.quantity - 1,
          };
        })
        .filter(
          (item) => item.quantity > 0
        )
    );
  };

  /*
   * SEPETİ TEMİZLE
   */
  const clearCart = () => {
    setCart([]);

    try {
      localStorage.removeItem(
        CART_STORAGE_KEY
      );
    } catch {
      console.error(
        "Sepet temizlenemedi."
      );
    }
  };

  /*
   * TOPLAM ÜRÜN ADEDİ
   */
  const totalItems = useMemo(() => {
    return cart.reduce(
      (total, item) =>
        total + item.quantity,
      0
    );
  }, [cart]);

  /*
   * TOPLAM FİYAT
   */
  const totalPrice = useMemo(() => {
    return cart.reduce(
      (total, item) =>
        total +
        item.price * item.quantity,
      0
    );
  }, [cart]);

  const contextValue: CartContextType = {
    cart,
    addToCart,
    removeFromCart,
    decreaseQuantity,
    clearCart,
    totalItems,
    totalPrice,
  };

  return (
    <CartContext.Provider
      value={contextValue}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context =
    useContext(CartContext);

  if (!context) {
    throw new Error(
      "useCart must be used inside CartProvider"
    );
  }

  return context;
}