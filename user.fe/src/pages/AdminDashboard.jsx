import { useEffect, useState } from 'react';
import axios from 'axios';
import './AdminDashboard.css'; // Make sure this path is correct

export default function AdminDashboard() {
  const [pickups, setPickups] = useState([]);

  const fetchPickups = async () => {
    try {
      const res = await axios.get('http://localhost:9000/admin/pickups');
      setPickups(res.data);
    } catch (err) {
      console.error('❌ Failed to load pickups', err);
      alert('Could not fetch pickup requests');
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await axios.put(`http://localhost:9000/admin/pickup/${id}`, { status });

      if (status === 'Declined' || status === 'Completed') {
        setPickups(prev => prev.filter(p => p._id !== id));
      } else {
        setPickups(prev =>
          prev.map(p => (p._id === id ? { ...p, status } : p))
        );
      }
    } catch (err) {
      console.error('❌ Failed to update status', err);
      alert('Could not update status');
    }
  };

  useEffect(() => {
    fetchPickups();
  }, []);

  return (
    <div className="admin-dashboard-wrapper">
      <h2>Admin Dashboard – Manage Pickup Requests</h2>
      {pickups.length === 0 ? (
        <p>No pickup requests available.</p>
      ) : (
        <table className="admin-dashboard-table">
          <thead>
            <tr>
              <th>User Name</th>
              <th>Waste Type</th>
              <th>Date</th>
              <th>Time</th>
              <th>Volume</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {pickups.map((p) => (
              <tr key={p._id}>
                <td>{p.userName}</td>
                <td>{p.wasteType}</td>
                <td>{p.date}</td>
                <td>{p.time}</td>
                <td>{p.volume}</td>
                <td><b>{p.status}</b></td>
                <td className="admin-action-buttons">
                  {p.status === 'Accepted' ? (
                    <button
                      onClick={() => updateStatus(p._id, 'Completed')}
                      className="completed-btn"
                    >
                      ✅ Completed
                    </button>
                  ) : (
                    <>
                      <button
                        onClick={() => updateStatus(p._id, 'Accepted')}
                        disabled={p.status === 'Accepted'}
                      >
                        Accept
                      </button>
                      <button
                        onClick={() => updateStatus(p._id, 'Declined')}
                      >
                        Decline
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
