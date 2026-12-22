import React from "react";

export default function About()
{
    return(
        <>
        <div className="text-center "><h1 className="font-bold text-4xl pl-30 pr-30">About Self-Care</h1>
      <h4 className="font-semibold pt-5 pb-20 pl-30 pr-30">Self-Care is a web-based healthcare platform that simplifies doctor discovery, appointment booking and basic healthcare record management, reducing dependence on phone calls, paperwork and long waits at clinics.</h4></div>
      <div className="grid grid-cols-3 gap-x-30 gap-y-10 justify-items-center pl-40 pr-40">
        <div className="border-0 shadow-2xl rounded-2xl w-90 h-50  hover:-translate-y-2  transition-all duration-300 ease-in-out cursor-pointer">
            <p><i className="fa-solid fa-bullseye text-[#38BDF8] pl-5 pt-7 text-2xl"></i></p>
            <p className="font-bold pl-5 pt-5">Our objective </p>
            <p className="w-90 pl-5 pt-2">Let patients search doctors by specialization, view profiles and availability, and book appointments online.</p>
        </div>
        <div className="border-0 shadow-2xl rounded-2xl w-90 h-50  hover:-translate-y-2  transition-all duration-300 ease-in-out cursor-pointer">
            <p><i className="fa-solid fa-user text-[#38BDF8] pl-5 pt-7 text-2xl"></i></p>
            <p className="font-bold pl-5 pt-5">Role-based access </p>
            <p className="w-90 pl-5 pt-2">Patients, doctors and administrators each get a dashboard with exactly the permissions they need.</p>
        </div>
        <div className="border-0 shadow-2xl rounded-2xl w-90 h-50  hover:-translate-y-2  transition-all duration-300 ease-in-out cursor-pointer">
            <p><i className="fa-solid fa-eye text-[#38BDF8] pl-5 pt-7 text-2xl"></i></p>
            <p className="font-bold pl-5 pt-5">Our approach </p>
            <p className="w-90 pl-5 pt-2">Digital records, verified doctors and transparent availability replace manual registers and repeated paperwork.</p>
        </div>
        <div className=" col-span-3 w-full border-0 shadow-2xl rounded-2xl  h-50  hover:-translate-y-2  transition-all duration-300 ease-in-out cursor-pointer">
            <p className="font-bold pl-5 pt-5">The project </p>
            <p className="w-full pl-5 pt-2">Self-Care is a BCA Final Year Project (academic year 2026–27) by students of President Institute of Computer Application, affiliated to Gujarat University, developed during industrial project training at Clickaway IT Solutions, Ahmedabad. It is built with React, Tailwind CSS, Node.js, Express.js and MongoDB.

Planned future scope: AI-based doctor recommendation, mobile apps, online lab-test booking and advanced prescription management. These are not part of the current release..</p>
        </div>
        </div>
        </>
    )
    
}