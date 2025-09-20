import React, { useState, useEffect } from "react";
import "./Donar.css";

const Donor = () => {
  const [Bonors, setDonors] = useState([]);
  const [Donor, setDonor] = useState({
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

  useEffect(() => {
    const fetchDonors = async () => {
      try {
        const res = await fetch("http://localhost:8080/api/donors");
        if (res.ok) setDonors(await res.json());
      } catch (err) {
        console.error(err);
      }
    };
    fetchDonors();
  }, []);

  const handleChange = (e) => setDonor({ ...donor, [e.target.name]: e.target.value });
  const handleLoginChange = (e) => setLogin({ ...login, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:8080/api/donors", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(donor),
      });
      if (res.ok) {
        const newDonor = await res.json();
        setDonors([...donors, newDonor]);
        setDonor({ name: "", bloodGroup: "", phone: "", email: "", location: "", username: "", password: "" });
        setShowModal(false);
        alert("Donor Registered Successfully!");
      }
    } catch (err) {
      alert("Error registering donor");
      console.error(err);
    }
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    const found = donors.find(d => d.username === login.username && d.password === login.password);
    if (found) {
      setLoggedIn(true);
      alert("Login Successful!");
    } else alert("Invalid credentials");
  };

  return (
    <div className="donor-container">
      <button className="register-btn" onClick={() => setShowModal(true)}>Register</button>

      <h2>Donor List</h2>
      <table className="donor-table">
        <thead>
          <tr><th>Name</th><th>Blood</th><th>Phone</th><th>Email</th><th>Location</th></tr>
        </thead>
        <tbody>
          {donors.length > 0 ? donors.map((d,i)=>(
            <tr key={i}>
              <td>{d.name}</td>
              <td>{d.bloodGroup}</td>
              <td>{d.phone}</td>
              <td>{d.email}</td>
              <td>{d.location}</td>
            </tr>
          )) : <tr><td colSpan="5">No donors registered yet.</td></tr>}
        </tbody>
      </table>

      {!loggedIn && (
        <div className="login-section">
          <h2>Login</h2>
          <form onSubmit={handleLoginSubmit}>
            <input type="text" name="username" placeholder="Username" value={login.username} onChange={handleLoginChange} required/>
            <input type="password" name="password" placeholder="Password" value={login.password} onChange={handleLoginChange} required/>
            <button type="submit">Login</button>
          </form>
        </div>
      )}

      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <span className="close-btn" onClick={() => setShowModal(false)}>&times;</span>
            <h2>Donor Registration</h2>
            <form onSubmit={handleSubmit}>
              <input name="name" value={donor.name} onChange={handleChange} placeholder="Name" required />
              <select name="bloodGroup" value={donor.bloodGroup} onChange={handleChange} required>
                <option value="">Select Blood Group</option>
                {["A+","A-","B+","B-","O+","O-","AB+","AB-"].map(g=><option key={g} value={g}>{g}</option>)}
              </select>
              <input name="phone" value={donor.phone} onChange={handleChange} placeholder="Phone" required />
              <input name="email" value={donor.email} onChange={handleChange} placeholder="Email" type="email" required />
              <input name="location" value={donor.location} onChange={handleChange} placeholder="Location" required />
              <input name="username" value={donor.username} onChange={handleChange} placeholder="Username" required />
              <input name="password" value={donor.password} onChange={handleChange} placeholder="Password" type="password" required />
              <button type="submit">Register</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Donor;
