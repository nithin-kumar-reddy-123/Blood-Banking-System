import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./BloodAvailability.css"; // Add styles for layout

const BloodAvailability = () => {
  const { bloodType } = useParams();
  const navigate = useNavigate();
  const bloodData = {
    "A+": 5, "A-": 3, "B+": 6, "B-": 2, "O+": 8, "O-": 1, "AB+": 4, "AB-": 2
  };

  return (
    <div className="availability-container">
      <h2>Blood Availability for {bloodType}</h2>
      <p>Available Quantity: {bloodData[bloodType] || "0"} liters</p>

      <button onClick={() => navigate(`/request-donor/${bloodType}`)}>Request from Donor</button>
      <button onClick={() => navigate(`/request-hospital/${bloodType}`)}>Request from Hospital</button>
    </div>
  );
};

export default BloodAvailability;
