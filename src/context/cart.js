import React, { createContext, useContext, useEffect, useMemo, useState } from "react";

const CART_KEY = "weigamer_cart";
const CartContext = createContext(null);

function readLS() {
  try { return JSON.parse(localStorage.getItem(CART_KEY)) ?? []; } catch { return []; }
}
function writeLS(v) { localStorage.setItem(CART_KEY, JSON.stringify(v)); }

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => readLS());
  useEffect(() => { writeLS(cart); }, [cart]);

  const add = (product, qty = 1) => {
    if (!product?.id) return;
    setCart(prev => {
      const i = prev.findIndex(x => x.id === product.id);
      if (i >= 0) { const n = [...prev]; n[i] = { ...n[i], qty: n[i].qty + qty }; return n; }
      return [...prev, { id: product.id, name: product.name, price: product.price, img: product.img, qty }];
    });
  };
  const updateQty = (id, qty) => setCart(prev => prev.map(i => i.id === id ? { ...i, qty: Math.max(1, +qty||1) } : i));
  const remove = (id) => setCart(prev => prev.filter(i => i.id !== id));
  const clear = () => setCart([]);

  const totals = useMemo(() => ({
    count: cart.reduce((s, i) => s + i.qty, 0),
    subtotal: cart.reduce((s, i) => s + i.qty * Number(i.price||0), 0),
  }), [cart]);

  const value = { cart, add, updateQty, remove, clear, totals };
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(){ const ctx = useContext(CartContext); if(!ctx) throw new Error("useCart dentro de <CartProvider>"); return ctx; }