import React, { useEffect, useState } from 'react';
import axios from 'axios';

const VictimDashboard = () => {
  const [victimData, setVictimData] = useState(null);
  const email = localStorage.setItem('userEmail', response.data.email);


  useEffect(() => {
    const fetchVictimInfo = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/victim/${email}`);
        setVictimData(res.data);
      } catch (err) {
        console.error('Failed to load victim data', err);
      }
    };

    if (email) fetchVictimInfo();
  }, [email]);

  return (
    <div style={{ maxWidth: 600, margin: 'auto', padding: '30px' }}>
      <h2>Victim Dashboard</h2>
      <p><strong>Email:</strong> {email}</p>
      {victimData ? (
        <div>
          <h4>Victim Request Info</h4>
          <p><strong>Request Type:</strong> {victimData.requestType}</p>
          <p><strong>Description:</strong> {victimData.description}</p>
          <p><strong>Status:</strong> {victimData.status}</p>
        </div>
      ) : (
        <p>Loading your request data...</p>
      )}
    </div>
  );
};

export default VictimDashboard;
