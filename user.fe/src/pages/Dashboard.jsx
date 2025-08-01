import { useEffect, useState } from 'react';
import axios from 'axios';

export default function Dashboard() {
  const userId = localStorage.getItem('userId');
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    axios
      .get(`http://localhost:9000/pickup/${userId}`)
      .then(res => setRequests(res.data))
      .catch(() => alert('Failed to load pickups'));
  }, [userId]);

  return (
    <div style={{ maxWidth: '700px', margin: 'auto', paddingTop: '30px' }}>
      <h2>My Pickup Requests</h2>
      {requests.length === 0 ? (
        <p>No pickups found.</p>
      ) : (
        <ul>
          {requests.map(p => (
            <li key={p._id} style={{ marginBottom: '10px' }}>
              <b>{p.date}</b> at {p.time} — {p.wasteType} ({p.volume})<br />
              <i>Status:</i> <b>{p.status}</b>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
