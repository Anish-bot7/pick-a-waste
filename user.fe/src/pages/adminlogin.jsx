import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './AdminLogin.css'; // ✅ Import the glassy CSS

export default function AdminLogin() {
  const [form, setForm] = useState({ email: '', password: '' });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post('http://localhost:9000/admin/login', form);

      if (res.data?.adminId) {
        localStorage.setItem('adminId', res.data.adminId);
        alert('✅ Admin login successful');
        navigate('/admin-dashboard');
      } else {
        alert('Unexpected response from server');
      }
    } catch (err) {
      console.error('❌ Admin login error:', err);
      const message =
        err.response?.data?.error || 'Server not reachable. Please try again.';
      alert(`Login failed: ${message}`);
    }
  };

  return (
    <div className="admin-login-background">
      <div className="admin-login-container">
        <h2>Admin Login</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Admin Email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="admin-login-input"
          />
          <input
            type="password"
            placeholder="Password"
            required
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            className="admin-login-input"
          />
          <button type="submit" className="admin-login-button">
            Login as Admin
          </button>
        </form>
      </div>
    </div>
  );
}
