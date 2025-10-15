import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/cart";
export default function CartBadge(){
  const { totals } = useCart();
  return <Link to="/cart" className="cart-badge" aria-label="Carrito">🛒<span className="count">{totals.count}</span></Link>;
}