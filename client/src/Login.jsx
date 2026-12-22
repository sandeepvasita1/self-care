import React, { useState } from "react";
import { Link } from "react-router-dom";
export default function Login() {
  const [user, setUser] = useState("patient");
  return (
    <div className="grid grid-cols-2 h-screen">
      <div className="flex flex-col p-15 bg-linear-to-br from-[#0F172A] to-[#0369a1] justify-between">
        <div className="text-2xl flex gap-3 items-center">
          <i className="fa-solid fa-hospital bg-linear-to-r from-cyan-400 to-blue-700 bg-clip-text text-transparent"></i>
          <span className="text-3xl font-bold bg-linear-to-r from-cyan-400 to-blue-700 bg-clip-text text-transparent">
            Self-Care
          </span>
        </div>
        <div className="flex flex-col gap-4 max-w-130">
          <p className="text-5xl text-white font-bold">
            Your health, organised.
          </p>
          <p className="text-lg text-[#cbd5e1]">
            Book doctors, track appointments and keep your records safe in one
            place.
          </p>
        </div>
        <div className="text-sm text-[#94a3b8]">
          BCA Final Year Project · Self-Care
        </div>
      </div>
      <div className="flex flex-col p-15 justify-center items-center">
        <div className="flex flex-col gap-2 w-100">
          <div className="text-4xl font-bold text-left">Log in</div>
          <div className="text-md text-[#64748b]">
            Choose your account type to continue.
          </div>
          <div>
            <div className="bg-gray-200 p-2 rounded-xl flex gap-4 justify-around">
              <button
                className={
                  user === "patient"
                    ? "bg-white p-3 rounded-2xl"
                    : "bg-gray-200 p-3 rounded-2xl"
                }
                onClick={() => setUser("patient")}
              >
                Patient
              </button>
              <button
                className={
                  user === "doctor"
                    ? "bg-white p-3 rounded-2xl"
                    : "bg-gray-200 p-3 rounded-2xl"
                }
                onClick={() => setUser("doctor")}
              >
                Doctor
              </button>
              <button
                className={
                  user === "admin"
                    ? "bg-white p-3 rounded-2xl"
                    : "bg-gray-200 p-3 rounded-2xl"
                }
                onClick={() => setUser("admin")}
              >
                Admin
              </button>
            </div>
          </div>
          <div>
            <p className="text-lg text-[#1e293b]">Email</p>
            <p className="outline-2 outline-transparent rounded-2xl focus-within:outline-[#38BDF8]">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full p-3 rounded-2xl border border-gray-200 outline-none focus:outline-1 focus:outline-[#0369a1] transition-all"
              />
            </p>
          </div>
          <div>
            <p className="text-lg text-[#1e293b]">Password</p>
            <p className="outline-2 outline-transparent rounded-2xl focus-within:outline-[#38BDF8]">
              <input
                type="password"
                placeholder="Enter your password"
                className="w-full p-3 rounded-2xl border border-gray-200 outline-none focus:outline-1 focus:outline-[#0369a1] transition-all"
              />
            </p>
          </div>
          <div>
            <button className="w-full p-2 rounded-xl bg-[#40aee9]">
              Log in as{" "}
              {user === "patient"
                ? "Patient"
                : user === "doctor"
                  ? "Doctor"
                  : "Admin"}
            </button>
          </div>
          {user === "admin" ? (
            ""
          ) : ( 
            <div className="text-center">
              New to Self-Care?
              {user === "patient" ? (
                <Link to="/patient/register" className="p-1 text-[#0369a1] font-bold">Create a Patient Account</Link>
              ) : (
                <Link to="/doctor/register" className="p-1 text-[#0369a1] font-bold">Create a Doctor Account</Link>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
