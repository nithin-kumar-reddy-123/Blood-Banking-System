import React, { useState } from "react";
import "./Donar.css";

const DonorComponent = () => {
  const [donor, setDonor] = useState({
    name: "",
    bloodGroup: "",
    phone: "",
    email: "",
    location: "",
  });

  const handleChange = (e) => {
    setDonor({ ...donor, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Donor Data:", donor);
    alert("Donor Registration Successful!");
    setDonor({ name: "", bloodGroup: "", phone: "", email: "", location: "" });
  };

  return (
    <div className="donor-container">
      <h2>Blood Donor Registration</h2>
      <form onSubmit={handleSubmit}>
        <label>Name:</label>
        <input type="text" name="name" value={donor.name} onChange={handleChange} required />

        <label>Blood Group:</label>
        <select name="bloodGroup" value={donor.bloodGroup} onChange={handleChange} required>
          <option value="">Select Blood Group</option>
          {["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"].map((group) => (
            <option key={group} value={group}>
              {group}
            </option>
          ))}
        </select>

        <label>Phone:</label>
        <input type="text" name="phone" value={donor.phone} onChange={handleChange} required />

        <label>Email:</label>
        <input type="email" name="email" value={donor.email} onChange={handleChange} required />

        <label>Location:</label>
        <input type="text" name="location" value={donor.location} onChange={handleChange} required />

        <button type="submit">Register</button>
      </form>
    </div>
  );
};

export default DonorComponent;
