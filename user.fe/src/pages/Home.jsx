import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Home.css'; // ✅ Import CSS

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      <h1 className="home-title">♻️ Pick A Waste</h1>
      <p className="home-subtitle">Choose your role to continue</p>

      <div className="card-container">
        <div className="role-card">
          <h2>Business User</h2>
          <button className="home-button" onClick={() => navigate('/login')}>
            Login
          </button>
          <button
            className="home-button alt"
            onClick={() => navigate('/register')}
          >
            Register
          </button>
        </div>

        <div className="role-card">
          <h2>Admin</h2>
          <button className="home-button" onClick={() => navigate('/admin-login')}>
            Admin Login
          </button>
        </div>
      </div>
    </div>
  );
};

export default Home;
