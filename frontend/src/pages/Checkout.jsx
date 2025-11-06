import React from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

export default function Checkout() {
  const navigate = useNavigate();
  const cart = JSON.parse(localStorage.getItem('cart') || '[]');
  const user = JSON.parse(localStorage.getItem('user') || 'null');

  const submitOrder = async () => {
    if (!user) return navigate('/login');
    try {
      const items = cart.map(i => ({ product: i.product, quantity: i.quantity }));
      const res = await api.post('/orders', { items });
      // Simulate payment by calling pay endpoint
      await api.post(`/orders/${res.data._id}/pay`);
      localStorage.removeItem('cart');
      alert('Compra realizada y pago simulado OK');
      navigate('/');
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || 'Error al procesar pedido');
    }
  };

  const total = cart.reduce((s,i)=> s + i.price * i.quantity, 0);

  return (
    <div>
      <h2>Checkout</h2>
      {cart.length === 0 ? <p className="empty">Carrito vacío</p> : (
        <>
          <p>Items: {cart.length}</p>
          <p>Total: ${total.toFixed(2)}</p>
          <button className="button" onClick={submitOrder}>Pagar (simulado)</button>
        </>
      )}
    </div>
  );
}
