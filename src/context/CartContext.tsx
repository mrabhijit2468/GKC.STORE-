import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import {
  calculateDeliveryFee,
  STORE_CONFIG,
} from "../config/storeConfig";
import { storageService } from "../services/storageService";
import { CartItem, DeliveryZone, Product, ProductColor } from "../types/store";

interface AddToCartParams {
  product: Product;
  size: string;
  color: ProductColor;
  quantity: number;
  openCartDrawer?: boolean;
}

interface CartContextValue {
  items: CartItem[];
  itemCount: number;
  subtotalNPR: number;
  deliveryZone: DeliveryZone;
  setDeliveryZone: (zone: DeliveryZone) => void;
  deliveryFeeNPR: number;
  totalNPR: number;
  freeDeliveryRemainingNPR: number;
  isDrawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  addToCart: (params: AddToCartParams) => void;
  updateQuantity: (cartItemId: string, nextQuantity: number) => void;
  removeItem: (cartItemId: string) => void;
  clearCart: () => void;
  lastAddedMessage: string | null;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => storageService.loadCart());
  const [deliveryZone, setDeliveryZone] = useState<DeliveryZone>("kathmandu-valley");
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [lastAddedMessage, setLastAddedMessage] = useState<string | null>(null);

  useEffect(() => {
    storageService.saveCart(items);
  }, [items]);

  const itemCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const subtotalNPR = useMemo(
    () => items.reduce((sum, item) => sum + item.priceNPR * item.quantity, 0),
    [items]
  );

  const deliveryFeeNPR = useMemo(
    () => calculateDeliveryFee(subtotalNPR, deliveryZone),
    [subtotalNPR, deliveryZone]
  );

  const totalNPR = subtotalNPR + deliveryFeeNPR;

  const freeDeliveryRemainingNPR = Math.max(
    0,
    STORE_CONFIG.delivery.freeKathmanduThresholdNPR - subtotalNPR
  );

  const addToCart = ({
    product,
    size,
    color,
    quantity,
    openCartDrawer = true,
  }: AddToCartParams) => {
    const cartItemId = `${product.id}__${size}__${color.name}`;
    const primaryImage = product.images[0];

    setItems((prev) => {
      const existingIndex = prev.findIndex((i) => i.cartItemId === cartItemId);
      if (existingIndex !== -1) {
        const updated = [...prev];
        const current = updated[existingIndex];
        const nextQty = Math.min(product.stock, current.quantity + quantity);
        updated[existingIndex] = { ...current, quantity: nextQty };
        return updated;
      }

      const newItem: CartItem = {
        cartItemId,
        productId: product.id,
        slug: product.slug,
        name: product.name,
        category: product.category,
        priceNPR: product.priceNPR,
        originalPriceNPR: product.originalPriceNPR,
        imageUrl: primaryImage?.url ?? "",
        imageFocalClass: primaryImage?.focalClass,
        selectedSize: size,
        selectedColor: color.name,
        selectedColorHex: color.hex,
        quantity: Math.min(product.stock, Math.max(1, quantity)),
        maxStock: product.stock,
      };
      return [...prev, newItem];
    });

    setLastAddedMessage(`${product.name} (${size}, ${color.name}) added to bag`);
    window.setTimeout(() => setLastAddedMessage(null), 3200);

    if (openCartDrawer) {
      setIsDrawerOpen(true);
    }
  };

  const updateQuantity = (cartItemId: string, nextQuantity: number) => {
    if (nextQuantity <= 0) {
      removeItem(cartItemId);
      return;
    }
    setItems((prev) =>
      prev.map((item) =>
        item.cartItemId === cartItemId
          ? { ...item, quantity: Math.min(item.maxStock, nextQuantity) }
          : item
      )
    );
  };

  const removeItem = (cartItemId: string) => {
    setItems((prev) => prev.filter((item) => item.cartItemId !== cartItemId));
  };

  const clearCart = () => {
    setItems([]);
    storageService.clearCart();
  };

  return (
    <CartContext.Provider
      value={{
        items,
        itemCount,
        subtotalNPR,
        deliveryZone,
        setDeliveryZone,
        deliveryFeeNPR,
        totalNPR,
        freeDeliveryRemainingNPR,
        isDrawerOpen,
        openDrawer: () => setIsDrawerOpen(true),
        closeDrawer: () => setIsDrawerOpen(false),
        addToCart,
        updateQuantity,
        removeItem,
        clearCart,
        lastAddedMessage,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return ctx;
}
