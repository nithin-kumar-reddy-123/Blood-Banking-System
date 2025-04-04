import React from "react";
import { useNavigate } from "react-router-dom";
import "./BloodRequest.css";

const BloodTypes = ["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"];

const BloodRequest = () => {
  const navigate = useNavigate();

  const handleBloodClick = (bloodType) => {
    navigate(`/BloodAvailability/${encodeURIComponent(bloodType)}`); // Fix navigation
  };

  return (
    <div className="blood-request-container">
      <h2>Select Blood Type</h2>
      <div className="blood-grid">
        {BloodTypes.map((type) => (
          <div key={type} className="blood-box" onClick={() => handleBloodClick(type)}>
            {type}
          </div>
        ))}
      </div>
    </div>
  );
};

export default BloodRequest;
