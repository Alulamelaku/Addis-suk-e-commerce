import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('buyer'); // default
  const [secretCode, setSecretCode] = useState('');

  const navigate = useNavigate();

  async function submit(e) {
    e.preventDefault();

    try {
      const res = await axios.post('http://localhost:4000/api/auth/register', {
        name,
        email,
        password,
        role,
        secretCode: role === "seller" ? secretCode : null
      });

      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));

      navigate('/');
    } catch (err) {
      alert('Register failed: ' + (err.response?.data?.error || err.message));
    }
  }

  return (
    <form onSubmit={submit} className="max-w-md bg-white p-4 rounded shadow">

      <h2 className="text-xl font-bold mb-4">Register</h2>

      <input
        className="w-full p-2 border mb-2"
        placeholder="Full Name"
        value={name}
        onChange={e => setName(e.target.value)}
        required
      />

      <input
        className="w-full p-2 border mb-2"
        placeholder="Email"
        value={email}
        onChange={e => setEmail(e.target.value)}
        required
      />

      <input
        className="w-full p-2 border mb-2"
        placeholder="Password"
        type="password"
        value={password}
        onChange={e => setPassword(e.target.value)}
        required
      />

      <label className="block font-semibold mb-1">Select Role</label>
      <select
        className="w-full p-2 border mb-3"
        value={role}
        onChange={e => setRole(e.target.value)}
      >
        <option value="buyer">Buyer</option>
        <option value="seller">Seller</option>
      </select>

      {role === "seller" && (
        <input
          className="w-full p-2 border mb-3"
          placeholder="Secret Code"
          value={secretCode}
          onChange={e => setSecretCode(e.target.value)}
          required
        />
      )}

      <button className="px-4 py-2 bg-green-600 text-white rounded w-full">
        Register
      </button>
    </form>
  );
}
