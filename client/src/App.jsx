import React from "react";
import Navbar from "./Navbar";
import { Route, Routes } from "react-router-dom";
import Home from "./Home";
import Footer from "./Footer";
import Services from "./Services";
import Login from "./Login";
import About from "./About";
// import PatientRegister from "./components/PatientRegister";
export default function App() {
  return (
    <div>
      <Navbar></Navbar>
      <Routes>
        <Route path="/" element={<Home></Home>}></Route>
        <Route path="/services" element={<Services></Services>}></Route>
        <Route path="/login" element={<Login></Login>}></Route>
        <Route path="/About" element={<About></About>}></Route>
        {/* <Route path="/patient/register" element={<PatientRegister></PatientRegister>}></Route> */}
      </Routes>
      <Footer></Footer>
    </div>
  );
}