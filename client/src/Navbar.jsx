import React from "react";
import { Link } from "react-router-dom";
export default function Navbar() {
  return (
    <nav className="group fixed h-screen top-0 left-0 flex">
      <div className=" bg-[#0F172A] h-screen w-16 flex flex-col justify-between group-hover:border-r-blue-400 group-hover:border-r items-center text-2xl py-5">
        <div>
          <i className="fa-solid fa-hospital bg-linear-to-r from-cyan-400 to-blue-700 bg-clip-text text-transparent"></i>
        </div>
        <ul className="flex flex-col gap-5">
          <li>
            <Link to="/">
              <i className="fa-solid fa-house-medical text-[#38BDF8] hover:bg-white/20 hover:rounded-sm p-2"></i>
            </Link>
          </li>
          <li>
            <Link to="/doctors">
              <i className="fa-solid fa-magnifying-glass text-[#38BDF8] hover:bg-white/20 hover:rounded-sm p-2"></i>
            </Link>
          </li>
          <li>
            <Link to="/services">
              <i className="fa-solid fa-truck-medical text-[#38BDF8] hover:bg-white/20 hover:rounded-sm p-2"></i>
            </Link>
          </li>
          <li>
            <Link to="/articles">
              <i className="fa-solid fa-book-medical text-[#38BDF8] hover:bg-white/20 hover:rounded-sm p-2"></i>
            </Link>
          </li>
          <li>
            <Link to="/about">
              <i className="fa-solid fa-circle-info text-[#38BDF8] hover:bg-white/20 hover:rounded-sm p-2"></i>
            </Link>
          </li>
          <li>
            <Link to="/contact">
              <i className="fa-solid fa-users text-[#38BDF8] hover:bg-white/20 hover:rounded-sm p-2"></i>
            </Link>
          </li>
        </ul>
        <div>
          <Link to='/profile'><i className="fa-solid fa-user-tie text-[#38BDF8] hover:bg-white/20 hover:rounded-sm p-2"></i></Link>
        </div>
      </div>
      <div className="h-screen bg-[#0F172A]/30 w-0 justify-between items-center text-2xl py-5 overflow-hidden whitespace-nowrap group-hover:w-36 flex flex-col transition-all duration-300">
        <p className="text-3xl font-bold bg-linear-to-r from-cyan-400 to-blue-700 bg-clip-text text-transparent">
          Self-Care
        </p>
        <div className="flex flex-col gap-5 bg-linear-to-r from-cyan-400 to-blue-700 bg-clip-text text-transparent font-bold text-lg">
          <p className="p-1">Home</p>
          <p className="p-1">Search</p>
          <p className="p-1">Services</p>
          <p className="p-1">Articles</p>
          <p className="p-1">About Us</p>
          <p className="p-1">Contact</p>
        </div>
        <p className="bg-linear-to-r from-cyan-400 to-blue-700 bg-clip-text text-transparent text-lg p-2">Profile</p>
      </div>
    </nav>
  );
}
