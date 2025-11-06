import React, { useEffect, useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

export default function AdminOrders() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "null");
  useEffect(() => {
    if (!user) navigate("/login");
    if (user && user.role !== "admin") navigate("/");
  }, []);

  const [orders, setOrders] = useState([]);

  const fetchOrders = async () => {
    try {
      const res = await api.get('/orders');
      setOrders(res.data);
    } catch (err) {
      console.error(err);
      alert('Error cargando pedidos');
    }
  };

  useEffect(() => { fetchOrders(); }, []);

  const updateStatus = async (id, status) => {
    try {
      await api.put(`/orders/${id}/status`, { status });
      fetchOrders();
    } catch (err) {
      alert('Error actualizando estado');
    }
  };

  return (
    <div>
      <h2>Gestión de Pedidos</h2>
      {orders.length === 0 ? <p className="empty">No hay pedidos.</p> : orders.map(o => (
        <div key={o._id} className="card">
          <h4>Pedido {o._id} - ${o.total.toFixed(2)}</h4>
          <p>Cliente: {o.user?.name} - {o.user?.email}</p>
          <p>Estado: {o.status}</p>
          <div>
            <strong>Items:</strong>
            {o.items.map((it,idx)=> <div key={idx}>{it.title} x {it.quantity} - ${it.price}</div>)}
          </div>
          <div className="flex" style={{ marginTop: 8 }}>
            <button className="button" onClick={() => updateStatus(o._id, 'shipped')}>Marcar como enviado</button>
            <button className="button" onClick={() => updateStatus(o._id, 'completed')}>Completar</button>
          </div>
        </div>
      ))}
    </div>
  );
}
