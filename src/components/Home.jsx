import React from "react";
import { Link } from "react-router-dom"; // Import Link
import "./Home.css";

const Home = () => {
  return (
    <div className="container">
      <header className="header">
        <h1>Blood Banking System</h1>
        <nav>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/donar">Donar</Link></li>
<<<<<<< HEAD
            <li><Link to="/BloodRequest">Blood Request</Link></li>
            <li><Link to="/BloodAvailability">Blood Availability</Link></li>
=======
            <li><Link to="request">Request</Link></li>
            <li><Link to="/contact">Contact</Link></li>

>>>>>>> d70d113ddf660499018bb238169c2a06aefcafa9
          </ul>
        </nav>
      </header>

      <main className="middle">
        <h2>Find Blood Donors & Save Lives</h2>
        <p>Connecting donors with those in need.</p>
      </main>

      <footer className="footer">
        <p>Follow us:</p>
        <div className="icons">
          <i className="fab fa-facebook"></i>
          <i className="fab fa-twitter"></i>
          <i className="fab fa-instagram"></i>
        </div>
      </footer>
    </div>
  );
};

export default Home;
