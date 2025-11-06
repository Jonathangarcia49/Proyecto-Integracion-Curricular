import React, { useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/auth/login", { email, password });
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      navigate("/");
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Error en login");
    }
  };

  return (
    <div style={{ maxWidth: 480 }}>
      <h2>Iniciar sesión</h2>
      <form onSubmit={submit}>
        <input className="input" placeholder="Correo" value={email} onChange={e => setEmail(e.target.value)} />
        <input className="input" placeholder="Contraseña" type="password" value={password} onChange={e => setPassword(e.target.value)} />
        <button className="button" type="submit">Ingresar</button>
      </form>

      <p style={{ marginTop: 12 }}>
        Para pruebas usa <b>admin@transpartes.local</b> / <b>admin123</b> o <b>cliente@transpartes.local</b> / <b>cliente123</b> (si ejecutaste seed).
      </p>
    </div>
  );
}
