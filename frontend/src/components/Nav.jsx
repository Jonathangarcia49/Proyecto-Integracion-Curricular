import React from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Nav() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "null");

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <nav className="nav">
      <div style={{ flex: 1 }}>
        <Link to="/">TransPartes</Link>
      </div>

      <div>
        <Link to="/">Inicio</Link>
        {" | "}
        <Link to="/cart">Carrito</Link>
        {" | "}
        {user ? (
          <>
            {user.role === "admin" && <><Link to="/admin/products">Admin</Link>{" | "}<Link to="/admin/orders">Pedidos</Link>{" | "}</>}
            <span style={{ marginRight: 8 }}>{user.name}</span>
            <button onClick={logout} className="button" style={{ marginLeft: 8 }}>Salir</button>
          </>
        ) : (
          <><Link to="/login">Iniciar sesión</Link>{" | "}<Link to="/register">Registrar</Link></>
        )}
      </div>
    </nav>
  );
}
