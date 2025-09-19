import React, { useState } from "react";
import "./Donar.css";

const DonorComponent = () => {
  const [donors, setDonors] = useState([]);
  const [donor, setDonor] = useState({
    name: "",
    bloodGroup: "",
    phone: "",
    email: "",
    location: "",
  });
  const [showModal, setShowModal] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [loggedInUser, setLoggedInUser] = useState(null);

  const handleChange = (e) => {
    setDonor({ ...donor, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setDonors([...donors, donor]);
    setShowModal(false);
    setShowLoginModal(true);
    setLoggedInUser({ name: donor.name, email: donor.email });
    setDonor({
      name: "",
      bloodGroup: "",
      phone: "",
      email: "",
      location: "",
    });
    alert("Donor Registration Successful!");
  };

  const handleLogin = (e) => {
    e.preventDefault();
    alert(`Logged in as ${loggedInUser.name}`);
    setShowLoginModal(false);
  };

  return (
    <div className="donor-container">
      <button className="register-btn" onClick={() => setShowModal(true)}>
        Register
      </button>

      <h2>Donor List</h2>
      <table className="donor-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Blood Group</th>
            <th>Phone</th>
            <th>Email</th>
            <th>Location</th>
          </tr>
        </thead>
        <tbody>
          {donors.length > 0 ? (
            donors.map((d, index) => (
              <tr key={index}>
                <td>{d.name}</td>
                <td>{d.bloodGroup}</td>
                <td>{d.phone}</td>
                <td>{d.email}</td>
                <td>{d.location}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5">No donors registered yet.</td>
            </tr>
          )}
        </tbody>
      </table>

      {/* Register Modal */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <span className="close-btn" onClick={() => setShowModal(false)}>
              &times;
            </span>
            <h2>Blood Donor Registration</h2>
            <form onSubmit={handleSubmit}>
              <label>Name:</label>
              <input
                type="text"
                name="name"
                value={donor.name}
                onChange={handleChange}
                required
              />

              <label>Blood Group:</label>
              <select
                name="bloodGroup"
                value={donor.bloodGroup}
                onChange={handleChange}
                required
              >
                <option value="">Select Blood Group</option>
                {["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"].map(
                  (group) => (
                    <option key={group} value={group}>
                      {group}
                    </option>
                  )
                )}
              </select>

              <label>Phone:</label>
              <input
                type="text"
                name="phone"
                value={donor.phone}
                onChange={handleChange}
                required
              />

              <label>Email:</label>
              <input
                type="email"
                name="email"
                value={donor.email}
                onChange={handleChange}
                required
              />

              <label>Location:</label>
              <input
                type="text"
                name="location"
                value={donor.location}
                onChange={handleChange}
                required
              />

              <button type="submit">Register</button>
            </form>
          </div>
        </div>
      )}

      {/* Login Modal */}
      {showLoginModal && loggedInUser && (
        <div className="modal-overlay">
          <div className="modal-content">
            <span
              className="close-btn"
              onClick={() => setShowLoginModal(false)}
            >
              &times;
            </span>
            <h2>Login</h2>
            <form onSubmit={handleLogin}>
              <label>Name:</label>
              <input type="text" value={loggedInUser.name} readOnly />
              <label>Email:</label>
              <input type="email" value={loggedInUser.email} readOnly />
              <button type="submit">Login</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default DonorComponent;
