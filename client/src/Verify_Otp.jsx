import React, { useRef, useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
export default function Verify_Otp() {
  const [timer, setTimer] = useState(60);
  const { pid, did } = useParams();

  const userId = pid || did;
  const role = pid ? "patient" : "doctor";
  const apiURL =  role === "patient" ? "patient" : "doctor";

  const otpref = useRef();
  const navigate = useNavigate();

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (timer <= 0) return;

    const interval = setInterval(() => {
      setTimer((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [timer]);

  const otpResend = async () => {
    setMessage("");

    try {
      setLoading(true);
      const requestData =
      role === "patient"
        ? { patientId: userId }
        : { doctorId: userId };

      const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/${apiURL}/resend-otp`,
          requestData,
      );

      setMessage(response.data.message);
      setTimer(60);
    } catch (error) {
      setMessage(error.response?.data?.message || "OTP resend failed");
    } finally {
      setLoading(false);
    }
  };

  const handleotpverify = async () => {
    setMessage("");

    const otp = otpref.current.value.trim();

    if (!/^[0-9]{4}$/.test(otp)) {
      setMessage("Please enter valid 4 digit OTP");
      return;
    }

    try {
      setLoading(true);

      const requestData =
      role === "patient"
        ? { patientId: userId }
        : { doctorId: userId };

      const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/${apiURL}/verify-otp`,
        {
          ...requestData,
          otp: otp,
        },
      );

      setMessage(response.data.message);

      navigate("/");
    } catch (error) {
      setMessage(error.response?.data?.message || "OTP verification failed");
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="flex flex-col h-screen p-20 items-center bg-linear-to-b from-[#eff8ff] to-[#c9dff5]">
      <div className="text-2xl flex gap-3 items-center mb-5">
        <i className="fa-solid fa-hospital bg-linear-to-r from-cyan-400 to-blue-700 bg-clip-text text-transparent"></i>
        <span className="text-3xl font-bold bg-linear-to-r from-cyan-400 to-blue-700 bg-clip-text text-transparent">
          Self-Care
        </span>
      </div>
      <div className="w-full max-w-100 bg-white rounded-2xl shadow-[0_0_3px_rgba(0,0,0,0.2)] p-10 flex flex-col items-center gap-3">
        <p className="text-3xl font-semibold">Check your email</p>
        <div className="text-center">
          <p className="text-[#64748b] text-lg">
            Enter The Verification code sent to
          </p>
          <p className="text-xl">Your Email</p>
        </div>
        <div>
          <input
            type="text"
            name=""
            ref={otpref}
            maxLength={4}
            id=""
            className="w-full text-center font-bold text-2xl p-2 rounded-xl border border-gray-400 outline-[#38bdf8]"
          />
        </div>
        <p className="text-[#64748b] text-lg">
          Didn't get a OTP ?{" "}
          <button
            type="button"
            disabled={loading || timer > 0}
            className="underline text-blue-600 disabled:text-gray-400 disabled:cursor-not-allowed"
            onClick={otpResend}
          >
            {timer > 0 ? `Resend in ${timer}s` : "Resend"}
          </button>
        </p>
        {message ? (
          <p className="text-sm text-center text-red-500">{message}</p>
        ) : (
          " "
        )}
        <p>
          <button
            type="button"
            disabled={loading}
            className="w-full bg-[#0ea5e9] p-2 rounded-xl text-white font-bold disabled:opacity-50"
            onClick={handleotpverify}
          >
            {loading ? "Verifying..." : "Verify Email"}
          </button>
        </p>
      </div>
    </div>
  );
}
