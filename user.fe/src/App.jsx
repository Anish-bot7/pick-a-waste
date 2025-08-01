import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home'; // This is the new homepage with user/admin login buttons
import Register from './pages/Register';
import Dashboard from './pages/Dashboard'; // User dashboard after login
import SchedulePickup from './pages/SchedulePickup'; // Pickup scheduling
import AdminLogin from './pages/adminlogin'; // Admin login
import AdminDashboard from './pages/AdminDashboard'; // (if you have this component)
import Userlogin from './pages/userlogin';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} /> {/* Home page */}
        <Route path="/login" element={<Userlogin />} /> {/* Business user login */}
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/schedulepickup" element={<SchedulePickup />} />
        <Route path="/admin-login" element={<AdminLogin />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} /> {/* Optional */}
      </Routes>
    </Router>
  );
}

export default App;
