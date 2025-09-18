import React from "react";
import { Link } from "react-router-dom";
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";

import Home from "./components/Home";
import Contact from "./components/Contact";
import Donar from "./components/Donar";
import BloodRequest from "./components/BloodRequest";
// import BloodAvailability from "./components/BloodAvailability";
import Request from "./components/Request";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/donar" element={<Donar />} />
        <Route path="/BloodRequest" element={<BloodRequest />} />
        {/* <Route path="/BloodAvailability" element={<BloodAvailability />} />  */}
        {/* <Route path="/BloodAvailability/:bloodType" element={<BloodAvailability />} /> */}
        <Route path="/request" element={<Request />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </Router>
  );
}

export default App;
