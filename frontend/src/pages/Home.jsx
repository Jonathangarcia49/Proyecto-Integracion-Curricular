import React, { useEffect, useState } from "react";
import api from "../services/api";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [q, setQ] = useState("");

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async (query) => {
    try {
      const res = await api.get("/products", { params: { q: query } });
      setProducts(res.data);
    } catch (err) {
      console.error(err);
      alert("Error cargando productos");
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchProducts(q);
  };

  const addToCart = (product) => {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    const existing = cart.find(i => i.product === product._id);
    if (existing) existing.quantity += 1;
    else cart.push({ product: product._id, title: product.title, price: product.price, quantity: 1 });
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Producto agregado al carrito");
  };

  return (
    <div>
      <h2>Catálogo de Repuestos</h2>

      <form onSubmit={handleSearch} style={{ marginBottom: 12 }}>
        <input className="input" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar producto..." />
        <button className="button" type="submit">Buscar</button>
      </form>

      {products.length === 0 ? (
        <p className="empty">No hay productos.</p>
      ) : (
        products.map(p => (
          <div key={p._id} className="card">
            <h3>{p.title} — ${p.price}</h3>
            <p>{p.brand} • {p.category}</p>
            <p>{p.description}</p>
            <div className="flex">
              <div>Stock: {p.stock}</div>
              <button className="button" style={{ marginLeft: "auto" }} onClick={() => addToCart(p)}>Agregar al carrito</button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}
