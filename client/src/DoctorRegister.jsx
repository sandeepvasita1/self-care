import React, { useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

export default function DoctorRegister() {
  const navigate = useNavigate();

  const nameRef = useRef();
  const dobRef = useRef();
  const genderRef = useRef();
  const phoneRef = useRef();
  const emailRef = useRef();
  const specializationRef = useRef();
  const qualificationRef = useRef();
  const experienceRef = useRef();
  const feeRef = useRef();
  const locationRef = useRef();
  const aboutRef = useRef();
  const videoRef = useRef();
  const profileRef = useRef();
  const documentRef = useRef();
  const passwordRef = useRef();
  const confirmPasswordRef = useRef();

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setMessage("");

    const formData = {
      name: nameRef.current.value.trim(),
      dateOfBirth: dobRef.current.value,
      gender: genderRef.current.value,
      phone_number: phoneRef.current.value.trim(),
      email: emailRef.current.value.trim().toLowerCase(),
      specialization: specializationRef.current.value,
      qualification: qualificationRef.current.value,
      experience: experienceRef.current.value,
      consultation_fee: feeRef.current.value,
      location: locationRef.current.value.trim(),
      about: aboutRef.current.value,
      offers_video: videoRef.current.checked,
      password: passwordRef.current.value,
      confirmPassword: confirmPasswordRef.current.value,
    };

    if (
      !nameRef.current.value.trim() ||
      !dobRef.current.value ||
      !genderRef.current.value ||
      !phoneRef.current.value ||
      !emailRef.current.value ||
      !specializationRef.current.value ||
      !qualificationRef.current.value.trim() ||
      !experienceRef.current.value ||
      !feeRef.current.value ||
      !locationRef.current.value.trim() ||
      // !documentRef.current.files[0] ||
      !passwordRef.current.value ||
      !confirmPasswordRef.current.value
    ) {
      setMessage("Please fill all required fields");
      return;
    }

    if (!/^[0-9]{10}$/.test(phoneRef.current.value.trim())) {
      setMessage("Please enter valid 10 digit phone number");
      return;
    }

    if (Number(experienceRef.current.value) < 0) {
      setMessage("Experience cannot be negative");
      return;
    }

    if (Number(feeRef.current.value) < 0) {
      setMessage("Consultation fee cannot be negative");
      return;
    }

    if (passwordRef.current.value.length < 8) {
      setMessage("Password must be at least 8 characters");
      return;
    }

    if (passwordRef.current.value !== confirmPasswordRef.current.value) {
      setMessage("Passwords do not match");
      return;
    }

    try {
      setLoading(true);

      const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/doctor/register`,
        formData,
      );

      setMessage(response.data.message);

      navigate(`/doctor/verify-otp/${response.data.doctorId}`);
    } catch (error) {
      setMessage(error.response?.data?.message || "Doctor registration failed");
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="flex flex-col items-center p-10 bg-linear-to-b from-[#eff8ff] to-[#f8fafc]">
      <div className="text-2xl flex gap-3 items-center mb-5">
        <i className="fa-solid fa-hospital bg-linear-to-r from-cyan-400 to-blue-700 bg-clip-text text-transparent"></i>
        <span className="text-3xl font-bold bg-linear-to-r from-cyan-400 to-blue-700 bg-clip-text text-transparent">
          Self-Care
        </span>
      </div>
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-[0_0_3px_rgba(0,0,0,0.2)] p-10 flex flex-col gap-3">
        <div>
          <p className="text-3xl font-bold">Join Self-Care as a doctor</p>
          <p className="text-[#64748b]">
            Your profile becomes public after an admin verifies your
            qualification document. Already registered?{" "}
            <Link to="/login" className="text-[#0284c7] font-bold">
              Log in
            </Link>
          </p>
        </div>
        <div>
          Full Name <span className="text-red-600">*</span>
        </div>
        <div>
          <input
            type="text"
            name=""
            id=""
            ref={nameRef}
            className="w-full p-2 rounded-xl border border-gray-400 outline-[#38bdf8]"
          />
        </div>
        <div className="grid grid-cols-2 gap-5">
          <div>
            <p className="mb-2">
              Date of birth <span className="text-red-600">*</span>{" "}
            </p>
            <p>
              <input
                type="date"
                name=""
                id=""
                ref={dobRef}
                className="w-full p-2 rounded-xl border border-gray-400 outline-[#38bdf8]"
              />
            </p>
          </div>
          <div>
            <p className="mb-2">
              Gender <span className="text-red-600">*</span>
            </p>
            <p>
              <select
                name=""
                id=""
                ref={genderRef}
                className="w-full p-2 rounded-xl border border-gray-400 outline-[#38bdf8]"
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
            <p className="mb-2">
              Phone Number <span className="text-red-600">*</span>
            </p>
            <p>
              <input
                type="text"
                name=""
                ref={phoneRef}
                id=""
                className="w-full p-2 rounded-xl border border-gray-400 outline-[#38bdf8]"
              />
            </p>
          </div>
          <div>
            <p className="mb-2">
              Email<span className="text-red-600">*</span>
            </p>
            <p>
              <input
                type="email"
                name=""
                id=""
                ref={emailRef}
                className="w-full p-2 rounded-xl border border-gray-400 outline-[#38bdf8]"
              />
            </p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-5">
          <div>
            <p className="mb-2">
              Specialization <span className="text-red-600">*</span>
            </p>
            <p>
              <select
                name=""
                id=""
                ref={specializationRef}
                className="w-full p-2 rounded-xl border border-gray-400 outline-[#38bdf8]"
              >
                <option value="">Select Specialization</option>

                <option value="General Physician">General Physician</option>
                <option value="Cardiologist">Cardiologist</option>
                <option value="Dermatologist">Dermatologist</option>
                <option value="Dentist">Dentist</option>
                <option value="Orthopedic">Orthopedic</option>
                <option value="Neurologist">Neurologist</option>
                <option value="Psychiatrist">Psychiatrist</option>
                <option value="Pediatrician">Pediatrician</option>
                <option value="Ophthalmologist">Ophthalmologist</option>
                <option value="ENT Specialist">ENT Specialist</option>
                <option value="Diabetologist">Diabetologist</option>
                <option value="Other">Other</option>
              </select>
            </p>
          </div>
          <div>
            <p className="mb-2">
              Qualification <span className="text-red-600">*</span>
            </p>
            <p>
              <input
                type="text"
                name=""
                id=""
                ref={qualificationRef}
                className="w-full p-2 rounded-xl border border-gray-400 outline-[#38bdf8]"
              />
            </p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-5">
          <div>
            <p className="mb-2">
              Experience (years) <span className="text-red-600">*</span>
            </p>
            <p>
              <input
                type="number"
                name=""
                id=""
                ref={experienceRef}
                className="w-full p-2 rounded-xl border border-gray-400 outline-[#38bdf8]"
              />
            </p>
          </div>
          <div>
            <p className="mb-2">
              Consultation fee (₹) <span className="text-red-600">*</span>
            </p>
            <p>
              <input
                type="number"
                name=""
                id=""
                ref={feeRef}
                className="w-full p-2 rounded-xl border border-gray-400 outline-[#38bdf8]"
              />
            </p>
          </div>
        </div>
        <div>
          Location/Address <span className="text-red-600">*</span>
        </div>
        {/* <div ><input type="text" name="" id="" className="w-full p-2 rounded-xl border border-gray-400 outline-[#38bdf8]"/></div> */}
        <div>
          <textarea
            name=""
            id=""
            ref={locationRef}
            className="w-full p-2 rounded-xl border border-gray-400 outline-[#38bdf8]"
          ></textarea>
        </div>
        <div>About you</div>
        <div>
          <textarea
            name=""
            id=""
            ref={aboutRef}
            className="w-full p-2 rounded-xl border border-gray-400 outline-[#38bdf8]"
          ></textarea>
        </div>
        <div className="flex items-baseline gap-3 border border-gray-400 p-2 rounded-xl">
          <input type="checkbox" name="" id="" ref={videoRef} />
          <div>
            <p className="text-md font-bold">I offer video consultations</p>
            <p className="text-sm text-[#64748b]">
              Patients can book a secure video call with you. You can change
              this anytime in My Profile.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-5">
          <div>
            <p className="mb-2">Profile Photo</p>
            <p>
              <input
                type="file"
                name=""
                id=""
                className="w-full p-2 rounded-xl border file:bg-sky-50 file:text-sky-700 file:font-semibold file:p-2 file:rounded-2xl border-gray-400 outline-[#38bdf8]"
              />
            </p>
          </div>
          <div>
            <p className="mb-2">
              Qualification document <span className="text-red-600">*</span>
            </p>
            <p>
              <input
                type="file"
                name=""
                id=""
                className="w-full p-2 input rounded-xl border file:bg-sky-50 file:text-sky-700 file:font-semibold file:p-2 file:rounded-2xl border-gray-400 outline-[#38bdf8]"
              />
            </p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-5">
          <div>
            <p className="mb-2">
              password <span className="text-red-600">*</span>
            </p>
            <p>
              <input
                type="password"
                name=""
                id=""
                ref={passwordRef}
                className="w-full p-2 rounded-xl border border-gray-400 outline-[#38bdf8]"
              />
            </p>
          </div>
          <div>
            <p className="mb-2">
              confirm password <span className="text-red-600">*</span>
            </p>
            <p>
              <input
                type="password"
                name=""
                id=""
                ref={confirmPasswordRef}
                className="w-full p-2 rounded-xl border border-gray-400 outline-[#38bdf8]"
              />
            </p>
          </div>
        </div>
        <p className="text-[#1e293b] text-sm">
          8+ characters, letters and numbers
        </p>
        {message ? <p className="text-center text-red-500">{message}</p> : " "}
        <div>
          <button
            type="button"
            onClick={handleSubmit}
            disabled={loading}
            className="w-full bg-[#0ea5e9] p-2 rounded-xl text-white font-bold"
          >
            {loading ? "Creating Account..." : "Create Account"}
          </button>
        </div>
      </div>
    </div>
  );
}
