import { useEffect, useState } from 'react';
import axios from 'axios';
import './SchedulePickup.css'; // 🌿 Import Go Green Theme styles

export default function SchedulePickup() {
  const userId = localStorage.getItem('userId');

  const [pickup, setPickup] = useState({
    userName: '',
    wasteType: '',
    date: '',
    time: '',
    volume: '',
    address: '',
    contact: ''
  });

  const [pickups, setPickups] = useState([]);

  const fetchPickups = async () => {
    try {
      const res = await axios.get(`http://localhost:9000/pickup/${userId}`);
      setPickups(res.data);
    } catch (err) {
      console.error('Failed to load pickups:', err);
    }
  };

  useEffect(() => {
    if (userId) fetchPickups();
  }, [userId]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!userId) {
      alert('User not logged in. Please log in first.');
      return;
    }

    const dataToSend = {
      userId,
      ...pickup
    };

    try {
      await axios.post('http://localhost:9000/pickup', dataToSend);
      alert('✅ Pickup scheduled successfully!');
      setPickup({
        userName: '',
        wasteType: '',
        date: '',
        time: '',
        volume: '',
        address: '',
        contact: ''
      });
      fetchPickups();
    } catch (err) {
      console.error(err);
      alert('❌ Failed to schedule pickup. Please try again.');
    }
  };

  return (
    <div className="schedule-wrapper">
      <h2>Schedule a Pickup</h2>
      <form onSubmit={handleSubmit}>
        <label>User Name:</label>
        <input
          type="text"
          required
          value={pickup.userName}
          onChange={(e) => setPickup({ ...pickup, userName: e.target.value })}
        />

        <label>Waste Type:</label>
        <select
          required
          value={pickup.wasteType}
          onChange={(e) => setPickup({ ...pickup, wasteType: e.target.value })}
        >
          <option value="">Select waste type</option>
          <option value="Food">Food</option>
          <option value="Plastic">Plastic</option>
          <option value="E-Waste">E-Waste</option>
          <option value="Metal">Metal</option>
        </select>

        <label>Date:</label>
        <input
          type="date"
          required
          value={pickup.date}
          onChange={(e) => setPickup({ ...pickup, date: e.target.value })}
        />

        <label>Time:</label>
        <input
          type="time"
          required
          value={pickup.time}
          onChange={(e) => setPickup({ ...pickup, time: e.target.value })}
        />

        <label>Volume (e.g., 10kg or 2 bags):</label>
        <input
          type="text"
          required
          value={pickup.volume}
          onChange={(e) => setPickup({ ...pickup, volume: e.target.value })}
        />

        <label>Address:</label>
        <input
          type="text"
          required
          value={pickup.address}
          onChange={(e) => setPickup({ ...pickup, address: e.target.value })}
        />

        <label>Contact Number:</label>
        <input
          type="text"
          required
          value={pickup.contact}
          onChange={(e) => setPickup({ ...pickup, contact: e.target.value })}
        />

        <button type="submit">Submit</button>
      </form>

      <hr />

      <h3>Your Scheduled Pickups</h3>
      {pickups.length === 0 ? (
        <p>No pickups scheduled yet.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Waste Type</th>
              <th>Date</th>
              <th>Time</th>
              <th>Volume</th>
              <th>Address</th>
              <th>Contact</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {pickups.map((p) => (
              <tr key={p._id}>
                <td>{p.wasteType}</td>
                <td>{p.date}</td>
                <td>{p.time}</td>
                <td>{p.volume}</td>
                <td>{p.address}</td>
                <td>{p.contact}</td>
                <td><b>{p.status}</b></td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
