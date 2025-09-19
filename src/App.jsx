import React from "react";
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";

import BloodAvailability from "./components/BloodAvailability";
import BloodRequest from "./components/BloodRequest";
import Contact from "./components/Contact";
import Donar from "./components/Donar";
<<<<<<< HEAD
import Home from "./components/Home";





=======
import BloodRequest from "./components/BloodRequest";
// import BloodAvailability from "./components/BloodAvailability";
>>>>>>> 3505f5e2561ac2799031a8f49576f17dd474f840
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