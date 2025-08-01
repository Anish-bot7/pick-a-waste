import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './Register.css'; // 👈 Make sure to create this CSS file

export default function Register() {
  const [form, setForm] = useState({ businessName: '', email: '', password: '' });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:9000/user/register', form);
      alert('✅ Registered successfully!');
      navigate('/');
    } catch (err) {
      alert(err.response?.data?.error || 'Registration failed.');
    }
  };

  return (
    <div className="register-background">
      <div className="register-container">
        <h2>Create Business Account</h2>
        <form onSubmit={handleSubmit}>
          <input
            className="register-input"
            placeholder="Business Name"
            required
            value={form.businessName}
            onChange={(e) => setForm({ ...form, businessName: e.target.value })}
          />
          <input
            className="register-input"
            type="email"
            placeholder="Email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
          <input
            className="register-input"
            type="password"
            placeholder="Password"
            required
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />
          <button type="submit" className="register-button">Register</button>
        </form>
      </div>
    </div>
  );
}
