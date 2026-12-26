import React, { useState, useRef } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

export default function PatientRegister() {
  const navigate = useNavigate();
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const nameRef = useRef();
  const dobRef = useRef();
  const genderRef = useRef();
  const bloodGroupRef = useRef();
  const phoneRef = useRef();
  const addressRef = useRef();
  const emailRef = useRef();
  const passwordRef = useRef();
  const confirmPasswordRef = useRef();

  const handleSubmit = async () => {
    setMessage("");

    const formData = {
      name: nameRef.current.value.trim(),
      dateOfBirth: dobRef.current.value,
      gender: genderRef.current.value,
      bloodGroup: bloodGroupRef.current.value,
      phone: phoneRef.current.value.trim(),
      address: addressRef.current.value.trim(),
      email: emailRef.current.value.trim().toLowerCase(),
      password: passwordRef.current.value,
      confirmPassword: confirmPasswordRef.current.value,
    };

    // Required fields validation
    if (
      !formData.name ||
      !formData.dateOfBirth ||
      !formData.gender ||
      !formData.phone ||
      !formData.email ||
      !formData.password ||
      !formData.confirmPassword
    ) {
      setMessage("Please fill all required fields");
      return;
    }

    // Phone validation
    if (!/^[0-9]{10}$/.test(formData.phone)) {
      setMessage("Enter a valid 10-digit phone number");
      return;
    }

    // Password validation
    if (formData.password.length < 8) {
      setMessage("Password must be at least 8 characters");
      return;
    }

    // Confirm password validation
    if (formData.password !== formData.confirmPassword) {
      setMessage("Passwords do not match");
      return;
    }

    try {
      setLoading(true);

      const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/patient/register`,
        formData,
      );

      navigate(`/patient/verify-otp/${response.data.patientId}`);
      
    } catch (error) {
      setMessage(error.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="flex flex-col items-center p-10 bg-linear-to-b from-[#eff8ff] to-[#c9dff5]">
      <div className="text-2xl flex gap-3 items-center mb-5">
        <i className="fa-solid fa-hospital bg-linear-to-r from-cyan-400 to-blue-700 bg-clip-text text-transparent"></i>
        <span className="text-3xl font-bold bg-linear-to-r from-cyan-400 to-blue-700 bg-clip-text text-transparent">
          Self-Care
        </span>
      </div>
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-[0_0_3px_rgba(0,0,0,0.2)] p-10 flex flex-col gap-3">
        <div>
          <p className="text-3xl font-bold">Create your patient account</p>
          <p className="text-[#64748b]">
            Already registered?{" "}
            <Link to="/login" className="text-[#0284c7] font-bold">
              Log in
            </Link>
          </p>
        </div>
        <div>
          Full Name <span className="text-red-600">*</span>
        </div>
        <div className="outline-2 rounded-xl outline-transparent focus-within:outline-[#38BDF8]">
          <input
            type="text"
            name=""
            id=""
            required
            className="w-full p-2 rounded-xl border border-gray-400 outline-none"
            ref={nameRef}
          />
        </div>
        <div className="grid grid-cols-2 gap-5">
          <div>
            <p className="mb-2">
              Date of birth <span className="text-red-600">*</span>{" "}
            </p>
            <p className="outline-2 rounded-xl outline-transparent focus-within:outline-[#38BDF8]">
              <input
                type="date"
                name=""
                id=""
                max={new Date().toISOString().split("T")[0]}
                required
                ref={dobRef}
                className="w-full p-2 rounded-xl border border-gray-400 outline-none"
              />
            </p>
          </div>
          <div>
            <p className="mb-2">
              Gender <span className="text-red-600">*</span>
            </p>
            <p className="outline-2 rounded-xl outline-transparent focus-within:outline-[#38BDF8]">
              <select
                name=""
                id=""
                required
                ref={genderRef}
                className="w-full p-2 rounded-xl border border-gray-400 outline-none"
              >
                <option value="">Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-5">
          <div>
            <p className="mb-2">Blood</p>
            <p className="outline-2 rounded-xl outline-transparent focus-within:outline-[#38BDF8]">
              <select
                name=""
                id=""
                ref={bloodGroupRef}
                className="w-full p-2 rounded-xl border border-gray-400 outline-none"
              >
                <option value="">Select Blood Group</option>
                <option value="A+">A+</option>
                <option value="A-">A-</option>
                <option value="B+">B+</option>
                <option value="B-">B-</option>
                <option value="AB+">AB+</option>
                <option value="AB-">AB-</option>
                <option value="O+">O+</option>
                <option value="O-">O-</option>
              </select>
            </p>
          </div>
          <div>
            <p className="mb-2">
              Phone Number <span className="text-red-600">*</span>
            </p>
            <p className="outline-2 rounded-xl outline-transparent focus-within:outline-[#38BDF8]">
              <input
                type="tel"
                name=""
                id=""
                required
                maxLength={10}
                ref={phoneRef}
                className="w-full p-2 rounded-xl border border-gray-400 outline-none"
              />
            </p>
          </div>
        </div>
        <div>Location/Address</div>
        {/* <div className="outline-2 rounded-xl outline-transparent focus-within:outline-[#38BDF8]"><input type="text" name="" id="" className="w-full p-2 rounded-xl border border-gray-400 outline-none"/></div> */}
        <div>
          <textarea
            name=""
            id=""
            ref={addressRef}
            className="w-full p-2 rounded-xl border border-gray-400 outline-[#38bdf8]"
          ></textarea>
        </div>
        <div>
          Email <span className="text-red-600">*</span>
        </div>
        <div className="outline-2 rounded-xl outline-transparent focus-within:outline-[#38BDF8]">
          <input
            type="email"
            name=""
            id=""
            required
            ref={emailRef}
            className="w-full p-2 rounded-xl border border-gray-400 outline-none"
          />
        </div>
        <div className="grid grid-cols-2 gap-5">
          <div>
            <p className="mb-2">
              password <span className="text-red-600">*</span>
            </p>
            <p className="outline-2 rounded-xl outline-transparent focus-within:outline-[#38BDF8]">
              <input
                type="password"
                name=""
                id=""
                required
                ref={passwordRef}
                className="w-full p-2 rounded-xl border border-gray-400 outline-none"
              />
            </p>
          </div>
          <div>
            <p className="mb-2">
              confirm password <span className="text-red-600">*</span>
            </p>
            <p className="outline-2 rounded-xl outline-transparent focus-within:outline-[#38BDF8]">
              <input
                type="password"
                name=""
                id=""
                required
                ref={confirmPasswordRef}
                className="w-full p-2 rounded-xl border border-gray-400 outline-none"
              />
            </p>
          </div>
        </div>
        <p className="text-[#1e293b] text-sm">
          8+ characters, letters and numbers
        </p>{" "}
        {message ? <p className="text-center text-red-500">{message}</p> : " "}
        <div>
          <button
            type="button"
            disabled={loading}
            className="w-full p-3 rounded-xl bg-[#0EA5E9] text-white"
            onClick={handleSubmit}
          >
            {loading ? "Please wait..." : "Create Account"}
          </button>
        </div>
      </div>
    </div>
  );
}
