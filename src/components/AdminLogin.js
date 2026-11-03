import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './AdminLogin.css';

export default function AdminLogin() {
  const [form, setForm] = useState({ username: '', password: '' });
  const navigate = useNavigate();

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    // Simulasi login sukses
    navigate('/admin/dashboard');
  }

  function handleForgotPassword() {
    alert('Forgot Password function goes here!');
  }

  return (
    <div className="admin-login-bg">
      <div className="admin-login-card">
        <div className="admin-login-header">
          <h2>Login Page Admin</h2>
          <div className="admin-login-subtitle">JeWePe Wedding Organizer</div>
        </div>
        <form className="admin-login-form" onSubmit={handleSubmit}>
          <div className="admin-login-group">
            <label>Username</label>
            <input
              type="text"
              name="username"
              placeholder="Enter your username"
              value={form.username}
              onChange={handleChange}
              required
            />
          </div>
          <div className="admin-login-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              value={form.password}
              onChange={handleChange}
              required
            />
          </div>
          {/* Forgot Password di bawah kanan input password, di atas button login */}
          <div className="admin-login-forgot-row">
            <button
              type="button"
              className="admin-login-forgot"
              onClick={handleForgotPassword}
            >
              Forgot Password?
            </button>
          </div>
          <button type="submit" className="admin-login-btn">Login</button>
        </form>
      </div>
    </div>
  );
}