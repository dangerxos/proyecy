import React from "react";
import { useCart } from "../context/cart";

export default function CartPage(){
  const { cart, updateQty, remove, clear, totals } = useCart();
  if(!cart.length) return <div className="container"><h2>Tu carrito</h2><p>Está vacío. Ve a Productos para agregar algo. 🛒</p></div>;
  return (
    <div className="container">
      <h2>Tu carrito</h2>
      <div className="cart-list">
        {cart.map(item => (
          <div className="cart-item" key={item.id}>
            {item.img ? <img src={item.img} alt={item.name} /> : null}
            <div className="info">
              <div className="name">{item.name}</div>
              <div className="price">${Number(item.price).toFixed(2)}</div>
            </div>
            <div className="qty">
              <input type="number" min="1" value={item.qty} onChange={e=>updateQty(item.id, e.target.value)} />
            </div>
            <button className="btn danger" onClick={()=>remove(item.id)}>Quitar</button>
          </div>
        ))}
      </div>
      <div className="cart-summary">
        <div>Ítems: {totals.count}</div>
        <div>Subtotal: ${totals.subtotal.toFixed(2)}</div>
        <div className="actions">
          <button className="btn outline" onClick={clear}>Vaciar carrito</button>
          <button className="btn">Pagar</button>
        </div>
      </div>
    </div>
  );
}