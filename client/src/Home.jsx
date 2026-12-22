import React from "react";
import { Link } from "react-router-dom";
export default function Home() {
  return (
    <div className="ml-16 w-[calc(100%-4rem)]">
      <div className="bg-linear-to-br from-[#090f1c] to-[#0883b7] py-18 flex justify-around items-center">
        <div className="w-fit flex flex-col gap-3">
          <p className="text-sm w-fit px-2 text-[#61daff] rounded-2xl content-center bg-white/10 border-2 border-white/20">
            Online Doctor Appointment & Healthcare Management
          </p>
          <p className="text-6xl font-bold text-white">Quality healthcare, </p>
          <p className="text-6xl font-bold text-[#14b8a6]">just a click away</p>

          <p className="w-120 text-lg text-[#cbd5e1]">
            Book appointments, consult verified doctors and manage your health
            records online with Self-Care.
          </p>
          <p className="p-2 w-fit bg-[#ffffff99] rounded-2xl flex gap-4 justify-center items-center">
            <span className="p-3 bg-white rounded-2xl flex gap-2 justify-center items-center outline-2 outline-transparent focus-within:outline-[#38BDF8]">
              <i className="fa-solid fa-magnifying-glass"></i>
              <input
                type="search"
                name=""
                id=""
                className="w-55 outline-none"
                placeholder="Doctor name or Condition"
              />
            </span>
            <span className="p-3 px-5 bg-white rounded-2xl">
              <select name="" id="">
                <option value="">All speacialization</option>
              </select>
            </span>
            <span>
              <input
                type="button"
                value="Search"
                className="p-3 bg-[#61daff] rounded-2xl text-white font-bold"
              />
            </span>
          </p>
          {/* <p>
            <Link to="/">Cardiologist</Link>
            <Link to="/">Denist</Link>
            <Link to="/">Dermatologist</Link>
            <Link to="/">Diabetologist</Link>
            <Link to="/">ENT Specialist</Link>
          </p> */}
        </div>
        <div className="max-w-100 text-2xl grid grid-cols-2 gap-4 p-6 rounded-3xl bg-white/10 border-2 border-white/20">
          <div className="p-5 rounded-2xl bg-white/10 text-center gap-4 outline-1 outline-white/20">
            <p>
              <i className="fa-solid fa-user-check text-[#14b8a6]"></i>
            </p>
            <p className="text-sm font-semibold text-white">Verified doctors</p>
          </div>
          <div className="p-5 rounded-2xl bg-white/10 text-center gap-4 outline-1 outline-white/20">
            <p>
              <i className="fa-regular fa-calendar-check text-[#14b8a6]"></i>
            </p>
            <p className="text-sm font-semibold text-white">Instant booking</p>
          </div>
          <div className="p-5 rounded-2xl bg-white/10 text-center gap-4 outline-1 outline-white/20">
            <p>
              <i className="fa-solid fa-file-medical text-[#14b8a6]"></i>
            </p>
            <p className="text-sm font-semibold text-white">Health records</p>
          </div>
          <div className="p-5 rounded-2xl bg-white/10 text-center gap-4 outline-1 outline-white/20">
            <p>
              <i className="fa-solid fa-video text-[#14b8a6]"></i>
            </p>
            <p className="text-sm font-semibold text-white">
              Video consultation
            </p>
          </div>
        </div>
      </div>
      <div className="w-full flex flex-col gap-10 p-16">
        <div className="flex flex-col gap-3 items-center ">
          <p className="text-black font-bold text-3xl">Healthcare services</p>
          <p className="text-[#333b46] font-semibold">
            Everything you need to find care and stay on top of it.
          </p>
        </div>
        <div className="grid grid-cols-4 gap-4">
          <div className="p-5 flex flex-col gap-3 rounded-2xl shadow-[0_0_20px_rgba(0,0,0,0.3)] transition-all hover:-translate-y-2">
            <p className="bg-[#befff7] w-fit p-3 rounded-lg">
              <i className="fa-solid fa-stethoscope text-[#38BDF8]"></i>
            </p>
            <p className="text-lg font-bold">Find specialist doctors</p>
            <p className="text-[#333b46] font-semibold">
              Search by name or specialization and compare experience, fees and
              ratings.
            </p>
          </div>
          <div className="p-5 flex flex-col gap-3 rounded-2xl shadow-[0_0_20px_rgba(0,0,0,0.3)] transition-all hover:-translate-y-2">
            <p className="bg-[#befff7] w-fit p-3 rounded-lg">
              <i className="fa-solid fa-calendar-check text-[#38BDF8]"></i>
            </p>
            <p className="text-lg font-bold">Book in minutes</p>
            <p className="text-[#333b46] font-semibold">
              Pick a date and an available slot. No calls, no queues.
            </p>
          </div>
          <div className="p-5 flex flex-col gap-3 rounded-2xl shadow-[0_0_20px_rgba(0,0,0,0.3)] transition-all hover:-translate-y-2">
            <p className="bg-[#befff7] w-fit p-3 rounded-lg">
              <i className="fa-solid fa-file-medical  text-[#38BDF8]"></i>
            </p>
            <p className="text-lg font-bold">Health records</p>
            <p className="text-[#333b46] font-semibold">
              Upload reports once and keep them private, organised and
              downloadable.
            </p>
          </div>
          <div className="p-5 flex flex-col gap-3 rounded-2xl shadow-[0_0_20px_rgba(0,0,0,0.3)] transition-all hover:-translate-y-2">
            <p className="bg-[#befff7] w-fit p-3 rounded-lg">
              <i className="fa-solid fa-wallet  text-[#38BDF8]"></i>
            </p>
            <p className="text-lg font-bold">Online payments</p>
            <p className=" font-semibold">
              See fees upfront and keep a clear payment history.
            </p>
          </div>
        </div>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-3xl font-bold pb-2">Top-rated doctors</p>
            <p className="text-[#333b46] font-semibold">
              Highly rated by patients on Self-Care.
            </p>
          </div>
          <div>
            <Link to="/doctors" className="border border-black/40 p-2 px-4 rounded-xl">
              View All<i className="fa-solid fa-arrow-right text-[#14b8a6]"></i>
            </Link>
          </div>
        </div>
        <div>{/* doctor will appeare here */}</div>
        <div className="flex flex-col gap-3 items-center ">
          <p className="text-black font-bold text-3xl">Why choose Self-Care</p>
        </div>
        <div className="grid grid-cols-4 gap-4 text-sm">
          <div className="p-5 flex gap-3">
            <p className="bg-[#befff7] w-fit h-fit p-3 rounded-lg">
              <i className="fa-regular fa-square-check text-[#14b8a6]"></i>
            </p>
            <div>
              <p className="text-lg font-bold">Verified doctors</p>
              <p className="text-[#333b46] font-semibold">
                Every doctor’s qualification document is reviewed by an admin
                before the profile goes public.
              </p>
            </div>
          </div>
          <div className="p-5 flex gap-3">
            <p className="bg-[#befff7] w-fit h-fit p-3 rounded-lg">
              <i className="fa-solid fa-lock  text-[#14b8a6]"></i>
            </p>
            <div>
              <p className="text-lg font-bold">Private by design</p>
              <p className="text-[#333b46] font-semibold">
                Medical files are never public URLs. Only you and authorised
                doctors can open them.
              </p>
            </div>
          </div>
          <div className="p-5 flex gap-3">
            <p className="bg-[#befff7] w-fit h-fit p-3 rounded-lg">
              <i className="fa-regular fa-clock  text-[#14b8a6]"></i>
            </p>
            <div>
              <p className="text-lg font-bold">Real-time slots</p>
              <p className="text-[#333b46] font-semibold">
                Slots update instantly, so two patients can never hold the same
                time.
              </p>
            </div>
          </div>
          <div className="p-5 flex gap-3">
            <p className="bg-[#befff7] w-fit h-fit p-3 rounded-lg">
              <i className="fa-regular fa-star  text-[#14b8a6]"></i>
            </p>
            <div>
              <p className="text-lg font-bold">Honest reviews</p>
              <p className="text-[#333b46] font-semibold">
                Only patients with a completed appointment can rate a doctor.
              </p>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-3xl font-bold pb-2">Healthcare articles</p>
          </div>
          <div>
            <Link to="/doctors" className="border border-black/40 p-2 px-4 rounded-xl">
              All Articles <i className="fa-solid fa-arrow-right text-[#14b8a6]"></i>
            </Link>
          </div>
        </div>
        <div>{/* article will appeare here */}</div>
        <div className="bg-linear-to-r from-[#0EA5E9] to-[#14b8a6] rounded-2xl p-15 flex flex-col  items-center gap-4 text-white">
          <p className="text-4xl font-bold">Ready to take care of your health?</p>
          <p className="flex flex-col items-center"><p>Create a free account and book your first appointment today.</p><p>Are you a doctor? Join our verified network.</p></p>
          <p className="flex gap-4">
            <Link to='/' className="bg-white text-black p-2 px-3 rounded-xl font-semibold">Create patient account</Link>
            <Link to='/' className="px-3 p-2 rounded-xl border border-white hover:bg-white/20 font-semibold">Join as a doctor</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
