import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Home.css";

const images = [
  "donation1.jpeg.jpg",
  "donation2.jpg",
  "donation3.jpg",
  "donation3.jpg",
];

const messages = [
  "Donate Blood. Save Lives.",
  "Be a Hero. Give Blood.",
  "Your blood can give someone another chance.",
  "One pint can save three lives.",
];

const Home = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="home-container">
      <header className="header">
        <h1>Blood Banking System</h1>
        <nav>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/donar">Donar</Link></li>
            <li><Link to="/BloodRequest">Blood Request</Link></li>
            <li><Link to="/request">Request</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </nav>
      </header>

      <main className="slideshow-section">
        <div className="slideshow">
          <img src={images[index]} alt="slide" className="slide-image" />
          <div className="overlay">
            <h2>{messages[index]}</h2>
          </div>
        </div>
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
