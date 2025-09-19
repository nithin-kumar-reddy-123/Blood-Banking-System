import React, { useState, useEffect } from "react";
import "./Donar.css";

const DonorComponent = () => {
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
  const [loggedIn, setLoggedIn] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [loggedInUser, setLoggedInUser] = useState(null);

  // Fetch donors from backend when component mounts
  useEffect(() => {
    const fetchDonors = async () => {
      try {
        const response = await fetch("http://localhost:8080/api/donors");
        if (response.ok) {
          const data = await response.json();
          setDonors(data);
        } else {
          console.error("Failed to fetch donors");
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
<<<<<<< HEAD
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
=======

    try {
      const response = await fetch("http://localhost:8080/api/donors", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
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
        alert("Donor Registration Successful!");
      } else {
        alert("Error registering donor. Please try again.");
      }
    } catch (error) {
      console.error("Error during registration:", error);
      alert("Error registering donor. Please try again.");
    }
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();

    const foundDonor = donors.find(
      (d) =>
        d.username === login.username &&
        d.password === login.password
    );

    if (foundDonor) {
      setLoggedIn(true);
      alert("Login Successful!");
    } else {
      alert("Invalid username or password. Please try again.");
    }
>>>>>>> 3505f5e2561ac2799031a8f49576f17dd474f840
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

<<<<<<< HEAD
=======
      {/* Donor Table */}
>>>>>>> 3505f5e2561ac2799031a8f49576f17dd474f840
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

<<<<<<< HEAD
      {/* Register Modal */}
=======
      {/* Login Form */}
      {!loggedIn && (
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
      )}

      {/* Registration Modal */}
>>>>>>> 3505f5e2561ac2799031a8f49576f17dd474f840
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
<<<<<<< HEAD
=======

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
>>>>>>> 3505f5e2561ac2799031a8f49576f17dd474f840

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
