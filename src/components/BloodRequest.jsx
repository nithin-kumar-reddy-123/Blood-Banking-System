import React, { useState } from "react";
import "./BloodRequest.css";
import Donar from "./Donar";
 // correct import

const BloodTypes = ["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"];

const BloodRequest = () => {
  const [selectedBloodType, setSelectedBloodType] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    address: "",
    location: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleBloodClick = (bloodType) => {
    setSelectedBloodType(bloodType);
    setSubmitted(false); // Reset on new selection
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!formData.location) {
      alert("Location is mandatory");
      return;
    }
    setSubmitted(true);
  };

  return (
    <div className="blood-request-container">
      <h2>Select Blood Type</h2>
      <div className="blood-grid">
        {BloodTypes.map((type) => (
          <div
            key={type}
            className="blood-box"
            onClick={() => handleBloodClick(type)}
          >
            {type}
          </div>
        ))}
      </div>

      {selectedBloodType && (
        <div className="request-form-section">
          <h3>Request for Blood: {selectedBloodType}</h3>
          <form onSubmit={handleFormSubmit}>
            <label>Name:</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              required
            />

            <label>Age:</label>
            <input
              type="number"
              name="age"
              value={formData.age}
              onChange={handleInputChange}
              required
            />

            <label>Address:</label>
            <input
              type="text"
              name="address"
              value={formData.address}
              onChange={handleInputChange}
              required
            />

            <label>Location (Required):</label>
            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleInputChange}
              required
            />

            <button type="submit">Request Blood</button>
          </form>
        </div>
      )}

      {submitted && (
        <div className="matched-donors">
          <h3>
            Available Donors for {selectedBloodType} in {formData.location}
          </h3>
          <Donar
            filterBloodGroup={selectedBloodType}
            filterLocation={formData.location}
          />
        </div>
      )}
    </div>
  );
};

export default BloodRequest;
