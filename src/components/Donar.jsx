import React, { useState, useEffect, useContext } from "react";
import "./Donar.css";
import { AuthContext } from "./AuthContext";

const Donar = () => {
  const [donors, setDonors] = useState([]);
  const [donor, setDonor] = useState({
    name: "",
    bloodGroup: "",
    phone: "",
    email: "",
    location: "",
    username: "",
    password: "",
  });

  const [login, setLogin] = useState({ username: "", password: "" });
  const [showModal, setShowModal] = useState(false);

  const { loggedIn, setLoggedIn } = useContext(AuthContext);

  // Fetch donors from backend
  useEffect(() => {
    const fetchDonors = async () => {
      try {
        const response = await fetch("http://localhost:8081/api/donors");
        if (response.ok) {
          const data = await response.json();
          setDonors(data);
        }
      } catch (error) {
        console.error("Error fetching donors:", error);
      }
    };

    fetchDonors();
  }, []);

  const handleChange = (e) => {
    setDonor({ ...donor, [e.target.name]: e.target.value });
  };

  const handleLoginChange = (e) => {
    setLogin({ ...login, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:8081/api/donors", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(donor),
      });

      if (response.ok) {
        const newDonor = await response.json();
        setDonors([...donors, newDonor]);
        setDonor({
          name: "",
          bloodGroup: "",
          phone: "",
          email: "",
          location: "",
          username: "",
          password: "",
        });
        setShowModal(false);
        setLoggedIn(true);
        alert("Donor Registration Successful!");
      } else {
        alert("Error registering donor.");
      }
    } catch (error) {
      console.error("Error during registration:", error);
    }
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();

    const foundDonor = donors.find(
      (d) => d.username === login.username && d.password === login.password
    );

    if (foundDonor) {
      setLoggedIn(true);
      alert("Login Successful!");
    } else {
      alert("Invalid credentials.");
    }
  };

  return (
    <div className="donor-container">
      {!loggedIn ? (
        <>
          {/* Register Button */}
          <button className="register-btn" onClick={() => setShowModal(true)}>
            Register
          </button>

          {/* Login Form */}
          <div className="login-section">
            <h2>Login</h2>
            <form onSubmit={handleLoginSubmit}>
              <label>Username:</label>
              <input
                type="text"
                name="username"
                value={login.username}
                onChange={handleLoginChange}
                required
              />

              <label>Password:</label>
              <input
                type="password"
                name="password"
                value={login.password}
                onChange={handleLoginChange}
                required
              />

              <button type="submit">Login</button>
            </form>
          </div>
        </>
      ) : (
        <>
          {/* Donor List */}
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
        </>
      )}

      {/* Registration Modal */}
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

              <label>Username:</label>
              <input
                type="text"
                name="username"
                value={donor.username}
                onChange={handleChange}
                required
              />

              <label>Password:</label>
              <input
                type="password"
                name="password"
                value={donor.password}
                onChange={handleChange}
                required
              />

              <button type="submit">Register</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Donar;
