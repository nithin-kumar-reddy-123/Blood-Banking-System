import React, { useState } from "react";
import { BrowserRouter as Router, Route, Routes, Navigate } from "react-router-dom";
import Home from "./components/Home";
import Donar from "./components/Donar";
import Request from "./components/Request";
import Contact from "./components/Contact";
import Login from "./components/Login";
import Register from "./components/Register";

const App = () => {
  const [loggedIn, setLoggedIn] = useState(false);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home loggedIn={loggedIn} />} />
        <Route path="/contact" element={<Contact />} />

        {/* Protected */}
        <Route
          path="/donar"
          element={loggedIn ? <Donar /> : <Navigate to="/login" />}
        />
        <Route
          path="/request"
          element={loggedIn ? <Request /> : <Navigate to="/login" />}
        />

        {/* Auth */}
        <Route path="/login" element={<Login setLoggedIn={setLoggedIn} />} />
        <Route path="/register" element={<Register setLoggedIn={setLoggedIn} />} />
      </Routes>
    </Router>
  );
};

export default App;
