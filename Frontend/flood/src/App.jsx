import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Register from './views/Register'; // adjust path if different
import VictimDashboard from './views/VictimDashboard';

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Register />} />
        <Route path="/victim-dashboard" element={<VictimDashboard />} />
        {/* You can add more routes here like login, dashboard, etc. */}
      </Routes>
    </Router>
  );
};

export default App;
