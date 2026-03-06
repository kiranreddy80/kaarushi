import React, { createContext, useContext, useMemo, useState } from "react";
import { getProductDescription } from "../utils/productDescriptions";

const CartContext = createContext(null);

const normalizePrice = (price) => {
  if (typeof price === "number") return price;
  if (typeof price === "string") {
    const onlyDigits = price.replace(/[^\d.]/g, "");
    const parsed = Number(onlyDigits);
    return Number.isNaN(parsed) ? 0 : parsed;
  }
  return 0;
};

const getProductKey = (product) => `${product.name}__${product.unit}`;

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);

  const addToCart = (product) => {
    const productKey = getProductKey(product);

    setCartItems((previous) => {
      const existing = previous.find((item) => item.productKey === productKey);

      if (existing) {
        return previous.map((item) =>
          item.productKey === productKey
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [
        ...previous,
        {
          productKey,
          name: product.name,
          description:
            product.description || getProductDescription(product.name, product.unit),
          unit: product.unit,
          image: product.image,
          price: normalizePrice(product.price),
          originalPrice: normalizePrice(product.originalPrice),
          quantity: 1,
        },
      ];
    });
  };

  const incrementItem = (productKey) => {
    setCartItems((previous) =>
      previous.map((item) =>
        item.productKey === productKey
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  const decrementItem = (productKey) => {
    setCartItems((previous) =>
      previous
        .map((item) =>
          item.productKey === productKey
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const getItemQuantity = (product) => {
    const existing = cartItems.find(
      (item) => item.productKey === getProductKey(product)
    );
    return existing?.quantity || 0;
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const totals = useMemo(() => {
    const subtotal = cartItems.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
    const deliveryFee = subtotal === 0 || subtotal >= 999 ? 0 : 49;
    const total = subtotal + deliveryFee;
    const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

    return { subtotal, deliveryFee, total, cartCount };
  }, [cartItems]);

  const value = {
    cartItems,
    addToCart,
    incrementItem,
    decrementItem,
    getItemQuantity,
    clearCart,
    ...totals,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used inside CartProvider");
  }
  return context;
};
