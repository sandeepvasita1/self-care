import React from "react";

export default function About()
{
    return(
        <>
        <div className="justify-item-center pr-40 pl-45 ">
            <div><h1 className="font-bold text-4xl pt-5 text-center pl-5">About Self-Care</h1>
            <p className="pt-5 text-center font-semibold ">Self-Care is a web-based healthcare platform that simplifies 
                doctor discovery, appointment booking and basic healthcare record management, 
                reducing dependence on phone calls, paperwork and long waits at clinics.</p>
                </div>
                <div className="grid grid-cols-3 pt-15 gap-x-20 gap-y-10 ">
                     <div className="border-0 shadow-2xl rounded-2xl w-80 h-50 hover:shadow-x1 hover:-translate-y-2 transition-all duration-300 ease-in-out cursor-pointer">
            <p><i className="fa-solid fa-stethoscope text-[#38BDF8] pl-5 pt-5 text-2xl"></i></p>
            <p className="font-bold pl-5 pt-5">Our objective </p>
            <p className="w-79 pl-5 pt-2 text-[#333b46] font-semibold">Let patients search doctors by specialization, view profiles and availability, and book appointments online.</p>
        </div>
         <div className="border-0 shadow-2xl rounded-2xl w-80 h-50  hover:-translate-y-2 transition-all duration-300 ease-in-out cursor-pointer">
            <p className=" "><i className="fa-solid fa-calendar-check text-[#38BDF8]  pl-5 pt-5 text-2xl"></i></p>
            <p className="font-bold pl-5 pt-5">Role-based access</p>
            <p className="w-79 pl-5 pt-2 text-[#333b46] font-semibold">Patients, doctors and administrators each get a dashboard with exactly the permissions they need.</p>
        </div>
         <div className="border-0 shadow-2xl rounded-2xl w-80 h-50  hover:-translate-y-2  transition-all duration-300 ease-in-out cursor-pointer">
            <p><i className="fa-solid fa-file-medical  text-[#38BDF8] pl-5 pt-5 text-2xl" ></i></p>
            <p className="font-bold pl-5 pt-5">Our approach</p>
            <p className="w-79 pl-5 pt-2 text-[#333b46] font-semibold">Digital records, verified doctors and transparent availability replace manual registers and repeated paperwork.</p>
        </div>
        <div className="col-span-3 w-270 border-0 shadow-2xl rounded-2xl h-70  hover:-translate-y-2  transition-all duration-300 ease-in-out cursor-pointer pb-5">
            <p><i className="fa-solid fa-file-medical  text-[#38BDF8] pl-5 text-2xl pt-5" ></i></p>
            <p className="font-bold pl-5 pt-5">The project</p>
            <p className="w-270 min-w-0 pl-5 pt-5 text-[#333b46] font-semibold text-1x1">Self-Care is a BCA Final Year Project (academic year 2026–27) by students of President Institute of Computer Application, affiliated to Gujarat University, developed during industrial project training at Clickaway IT Solutions, Ahmedabad. It is built with React, Tailwind CSS, Node.js, Express.js and MongoDB.
                <br></br>

Planned future scope: AI-based doctor recommendation, mobile apps, online lab-test booking and advanced prescription management. These are not part of the current release.</p>
        </div>
                </div>
        </div>
    </>
    )
    
}