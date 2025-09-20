import React, { useState, useEffect, useContext } from "react";
import "./Donar.css";
import { AuthContext } from "../components/AuthContext";

const Donar = () => {
  const { loggedIn, setLoggedIn } = useContext(AuthContext);
  const [donors, setDonors] = useState([]);
  const [login, setLogin] = useState({ username: "", password: "" });
  const [registerData, setRegisterData] = useState({
    name: "", bloodGroup: "", phone: "", email: "", username: "", password: ""
  });
  const [showRegister, setShowRegister] = useState(false);

  // Fetch donors
  useEffect(() => {
    if (!loggedIn) return;
    fetch("http://localhost:8081/api/donors")
      .then(res => res.json())
      .then(data => setDonors(data))
      .catch(err => console.error(err));
  }, [loggedIn]);

  const handleLoginChange = (e) => setLogin({...login, [e.target.name]: e.target.value});
  const handleRegisterChange = (e) => setRegisterData({...registerData, [e.target.name]: e.target.value});

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    const found = donors.find(d => d.username === login.username && d.password === login.password);
    if(found) { setLoggedIn(true); alert("Login successful!"); }
    else alert("Invalid credentials");
  };

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    fetch("http://localhost:8081/api/donors", {
      method: "POST",
      headers: {"Content-Type":"application/json"},
      body: JSON.stringify(registerData)
    })
    .then(res => res.json())
    .then(newDonor => {
      setDonors([...donors, newDonor]);
      setLoggedIn(true);
      alert("Registration successful!");
    })
    .catch(err => console.error(err));
  };

  if (!loggedIn) {
    return (
      <div className="auth-container">
        {!showRegister ? (
          <form className="auth-form" onSubmit={handleLoginSubmit}>
            <h2>Login</h2>
            <input type="text" placeholder="Username" name="username" value={login.username} onChange={handleLoginChange} required />
            <input type="password" placeholder="Password" name="password" value={login.password} onChange={handleLoginChange} required />
            <button type="submit">Login</button>
            <p>Don't have an account? <span style={{color:"#e63946", cursor:"pointer"}} onClick={() => setShowRegister(true)}>Register</span></p>
          </form>
        ) : (
          <form className="auth-form" onSubmit={handleRegisterSubmit}>
            <h2>Register</h2>
            {["name","bloodGroup","phone","email","username","password"].map(field => (
              <input
                key={field}
                type={field==="password"?"password":"text"}
                placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
                name={field}
                value={registerData[field]}
                onChange={handleRegisterChange}
                required
              />
            ))}
            <button type="submit">Register</button>
            <p>Already have an account? <span style={{color:"#e63946", cursor:"pointer"}} onClick={() => setShowRegister(false)}>Login</span></p>
          </form>
        )}
      </div>
    );
  }

  return (
    <div className="donor-list">
      <h2>Donor List</h2>
      <table>
        <thead>
          <tr>
            <th>Name</th><th>Blood Group</th><th>Phone</th><th>Email</th><th>Username</th>
          </tr>
        </thead>
        <tbody>
          {donors.length>0 ? donors.map((d,i) => (
            <tr key={i}>
              <td>{d.name}</td><td>{d.bloodGroup}</td><td>{d.phone}</td><td>{d.email}</td><td>{d.username}</td>
            </tr>
          )) : <tr><td colSpan="5">No donors registered yet.</td></tr>}
        </tbody>
      </table>
    </div>
  );
};

export default Donar;
