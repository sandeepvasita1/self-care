import React from "react";
import Navbar from "./Navbar";
import { Route, Routes, useLocation } from "react-router-dom";
import Home from "./Home";
import Footer from "./Footer";
import Services from "./Services";
import Login from "./Login";
import About from "./About";
import PatientRegister from "./PatientRegister";
import DoctorRegister from "./DoctorRegister";
import Verify_Otp from "./Verify_Otp";

export default function App() {
   const location = useLocation();

  const hidelayout =
    ["/login", "/patient/register", "/doctor/register"].includes(
      location.pathname,
    ) ||
    location.pathname.startsWith("/patient/verify-otp/") ||
    location.pathname.startsWith("/doctor/verify-otp/");
  return (
    <div>
      {!hidelayout && <Navbar />}
      <Routes>
        <Route path="/" element={<Home></Home>}></Route>
        <Route path="/services" element={<Services></Services>}></Route>
        <Route path="/login" element={<Login></Login>}></Route>
        <Route path="/About" element={<About></About>}></Route>
        <Route path="/patient/register" element={<PatientRegister></PatientRegister>}></Route>
        <Route path="/patient/verify-otp/:pid" element={<Verify_Otp />} />
        <Route path="/doctor/verify-otp/:did" element={<Verify_Otp />} />
        <Route path="/doctor/register" element={<DoctorRegister />} />

      </Routes>
      <Footer></Footer>
    </div>
  );
}