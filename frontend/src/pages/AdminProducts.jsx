import React, { useEffect, useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

export default function AdminProducts() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "null");
  useEffect(() => {
    if (!user) navigate("/login");
    if (user && user.role !== "admin") navigate("/");
  }, []);

  const [products, setProducts] = useState([]);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ title: "", brand: "", description: "", price: 0, stock: 0, category: "" });

  const fetchProducts = async () => {
    try {
      const res = await api.get("/products");
      setProducts(res.data);
    } catch (err) {
      console.error(err);
      alert("Error cargando productos");
    }
  };

  useEffect(() => { fetchProducts(); }, []);

  const handleChange = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const createProduct = async () => {
    try {
      await api.post("/products", { ...form, price: Number(form.price), stock: Number(form.stock) });
      setForm({ title: "", brand: "", description: "", price: 0, stock: 0, category: "" });
      fetchProducts();
    } catch (err) {
      alert(err.response?.data?.message || "Error creando producto");
    }
  };

  const startEdit = (p) => { setEditing(p._id); setForm({ title: p.title, brand: p.brand, description: p.description, price: p.price, stock: p.stock, category: p.category }); };

  const saveEdit = async () => {
    try {
      await api.put(`/products/${editing}`, { ...form, price: Number(form.price), stock: Number(form.stock) });
      setEditing(null);
      setForm({ title: "", brand: "", description: "", price: 0, stock: 0, category: "" });
      fetchProducts();
    } catch (err) {
      alert(err.response?.data?.message || "Error actualizando");
    }
  };

  const del = async (id) => {
    if (!confirm("Eliminar producto?")) return;
    try {
      await api.delete(`/products/${id}`);
      fetchProducts();
    } catch (err) {
      alert("Error eliminando");
    }
  };

  return (
    <div>
      <h2>Panel de administración - Productos</h2>

      <div className="card" style={{ marginBottom: 20 }}>
        <h3>{editing ? "Editar producto" : "Crear producto"}</h3>
        <input name="title" className="input" placeholder="Título" value={form.title} onChange={handleChange} />
        <input name="brand" className="input" placeholder="Marca" value={form.brand} onChange={handleChange} />
        <input name="category" className="input" placeholder="Categoría" value={form.category} onChange={handleChange} />
        <textarea name="description" className="input" placeholder="Descripción" value={form.description} onChange={handleChange} />
        <input name="price" type="number" className="input" placeholder="Precio" value={form.price} onChange={handleChange} />
        <input name="stock" type="number" className="input" placeholder="Stock" value={form.stock} onChange={handleChange} />
        <div className="flex">
          {editing ? (
            <>
              <button className="button" onClick={saveEdit}>Guardar</button>
              <button className="button" onClick={() => { setEditing(null); setForm({ title: "", brand: "", description: "", price: 0, stock: 0, category: "" }); }}>Cancelar</button>
            </>
          ) : (
            <button className="button" onClick={createProduct}>Crear</button>
          )}
        </div>
      </div>

      <h3>Lista de productos</h3>
      {products.map(p => (
        <div key={p._id} className="card">
          <h4>{p.title} - ${p.price}</h4>
          <p>{p.brand} • {p.category}</p>
          <div className="flex">
            <button className="button" onClick={() => startEdit(p)}>Editar</button>
            <button className="button" onClick={() => del(p._id)}>Eliminar</button>
          </div>
        </div>
      ))}
    </div>
  );
}
