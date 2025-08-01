// src/pages/Login.jsx
import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './login.css';



export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post('http://localhost:9000/user/login', form);

      if (res.data?.userId) {
        localStorage.setItem('userId', res.data.userId);
        alert('✅ Login successful');
        navigate('/SchedulePickup');
      } else {
        alert('Unexpected response from server');
      }
    } catch (err) {
      console.error('❌ Login error:', err);
      const message = err.response?.data?.error || 'Server not reachable. Please try again.';
      alert(`Login failed: ${message}`);
    }
  };

  return (
    <div className="login-background">
      <div className="login-container">
        
        <h2>Business Login</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="login-input"
          />
          <input
            type="password"
            placeholder="Password"
            required
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            className="login-input"
          />
          <button type="submit" className="login-button">
            Login
          </button>
        </form>
       
      </div>
    </div>
  );
}
