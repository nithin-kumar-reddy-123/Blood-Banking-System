import React from "react";
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import Contact from "./components/Contact";
import Donar from "./components/Donar"; // Import Donor Component
<<<<<<< HEAD
import BloodRequest from "./components/BloodRequest";
import BloodAvailability from "./components/BloodAvailability";
=======
import Home from "./components/Home";
import Request from "./components/Request";



>>>>>>> d70d113ddf660499018bb238169c2a06aefcafa9

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/donar" element={<Donar />} />
<<<<<<< HEAD
        <Route path="/BloodRequest" element={<BloodRequest />} />
        <Route path="/BloodAvailability" element={<BloodAvailability />} /> 
        <Route path="/BloodAvailability/:bloodType" element={<BloodAvailability />} /> {/* Dynamic Route */}
=======
        <Route path="/request" element={<Request />} />
        <Route path="/contact" element={<Contact />} />

>>>>>>> d70d113ddf660499018bb238169c2a06aefcafa9
      </Routes>
    </Router>
  );
}

export default App;
