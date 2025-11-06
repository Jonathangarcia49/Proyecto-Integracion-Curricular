import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Cart() {
  const navigate = useNavigate();
  const [cart, setCart] = useState([]);

  useEffect(() => {
    setCart(JSON.parse(localStorage.getItem('cart') || '[]'));
  }, []);

  const changeQty = (idx, delta) => {
    const c = [...cart];
    c[idx].quantity = Math.max(1, c[idx].quantity + delta);
    setCart(c);
    localStorage.setItem('cart', JSON.stringify(c));
  };

  const remove = (idx) => {
    const c = [...cart];
    c.splice(idx,1);
    setCart(c);
    localStorage.setItem('cart', JSON.stringify(c));
  };

  const checkout = () => {
    if (cart.length === 0) return alert('Carrito vacío');
    navigate('/checkout');
  };

  const total = cart.reduce((s,i)=> s + i.price * i.quantity, 0);

  return (
    <div>
      <h2>Carrito</h2>
      {cart.length === 0 ? <p className="empty">Tu carrito está vacío.</p> : cart.map((it, idx) => (
        <div key={idx} className="card">
          <h4>{it.title} - ${it.price}</h4>
          <div className="flex">
            <button className="button" onClick={() => changeQty(idx, -1)}>-</button>
            <div>{it.quantity}</div>
            <button className="button" onClick={() => changeQty(idx, 1)}>+</button>
            <div style={{ marginLeft: 'auto' }}>
              <button className="button" onClick={() => remove(idx)}>Eliminar</button>
            </div>
          </div>
        </div>
      ))}
      <div style={{ marginTop: 12 }}>
        <h3>Total: ${total.toFixed(2)}</h3>
        <button className="button" onClick={checkout}>Finalizar compra</button>
      </div>
    </div>
  );
}
