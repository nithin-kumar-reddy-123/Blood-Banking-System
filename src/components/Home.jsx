import React from "react";
import "./Home.css";

const Home = () => {
  return (
    <div className="container">
     
      <header className="header">
        <h1>Blood Banking System</h1>
        <nav>
          <ul>
            <li><a href="#">Home</a></li>
            <li><a href="#">Donate</a></li>
            <li><a href="#">Request</a></li>
            <li><a href="#">Contact</a></li>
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
