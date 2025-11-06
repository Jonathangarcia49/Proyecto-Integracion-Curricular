import React, { useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('/auth/register', { name, email, password });
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      navigate('/');
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || 'Error en registro');
    }
  };

  return (
    <div style={{ maxWidth: 480 }}>
      <h2>Registrarse</h2>
      <form onSubmit={submit}>
        <input className="input" placeholder="Nombre" value={name} onChange={e => setName(e.target.value)} />
        <input className="input" placeholder="Correo" value={email} onChange={e => setEmail(e.target.value)} />
        <input className="input" placeholder="Contraseña" type="password" value={password} onChange={e => setPassword(e.target.value)} />
        <button className="button" type="submit">Crear cuenta</button>
      </form>
    </div>
  );
}
