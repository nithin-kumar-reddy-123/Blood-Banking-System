import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./components/Home";
import Donar from "./components/Donar"; // Import Donor Component
import BloodRequest from "./components/BloodRequest";
import BloodAvailability from "./components/BloodAvailability";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/donar" element={<Donar />} />
        <Route path="/BloodRequest" element={<BloodRequest />} />
        <Route path="/BloodAvailability" element={<BloodAvailability />} /> 
        <Route path="/BloodAvailability/:bloodType" element={<BloodAvailability />} /> {/* Dynamic Route */}
      </Routes>
    </Router>
  );
}

export default App;
