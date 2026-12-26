import React from "react";
import {Link} from "react-router-dom";

export default function Footer()
{
    return(
        <>
        <div className="bg-[#0F172A] flex gap-15 justify-center pl-25">
            <div className=" pl-10"><i className="fa-solid fa-square-plus text-[#388DF8] text-2xl pr-2 pt-5"></i><span className="text-white font-bold text-2xl">Self</span><span className="text-[#38BDF8] text-2xl font-bold">-Care</span>
            <p className="h-50 w-40  text-white pt-5">Find trusted doctors,
                book appointments online and keep your
                  health records in one secure place.
                  <br></br>
                 <Link  to="https://www.instagram.com/sandeepvasita1/" ><i className="fa-brands fa-instagram text-pink-800 text-2xl pt-3"></i></Link>
                  <Link  to="https://www.instagram.com/sandeepvasita1/"><i className="pl-5 fa-brands fa-twitter fa-canvas-roomy  text-blue-600 text-2xl"></i></Link>
                  <Link><i className="pl-5 fa-brands fa-facebook fa-canvas-roomy text-blue-900 text-2xl"></i></Link>
                  </p>
                  </div>
                  <div className="">
                    <p className="text-1x2 text-white font-bold pt-5">Platform</p>
                    <ul className="text-white pt-5 w-50">
                        <Link to="/"><li>Home</li></Link>
                        <Link to="/"><li className="pt-2">Find Doctor</li></Link>
                        <Link to="/"><li className="pt-2">Services</li></Link>
                        <Link to="/"><li className="pt-2">Health Articless</li></Link>
                         <Link to="/"><li className="pt-2">About Us</li></Link>
                          <Link to="/"><li className="pt-2">Contact</li></Link>
                    </ul>
                    
                  </div>
                  <div className="">
                    <p className="text-1x2 text-white font-bold pt-5">For You</p>
                    <ul className="text-white pt-5 w-50">
                        <Link to="/"><li>Patient sign up</li></Link>
                        <Link to="/"><li className="pt-2">join as a doctor</li></Link>
                        <Link to="/"><li className="pt-2">Login</li></Link>
                        
                    </ul>
                    
                  </div>
                  <div className="">
                    <p className="text-1x2 text-white font-bold pt-5">Contact</p>
                    <ul className="text-white pt-5">
                        <Link to="/"><li><i className="fa-solid fa-location-dot pr-2"> </i>Ahmedabad,Gujarat,India</li></Link>
                        <Link to="/"><li><i className="fa-solid fa-phone pr-2 pt-2"></i>+91 9725852876</li></Link>
                        <Link to="/"><li><i className="fa-solid fa-envelope-open pr-2 pt-2"></i>selfcareofficil@gmail.com</li></Link>
                        
                    </ul>
                    
                  </div>
                  <hr className="bg-amber-800"></hr>

        </div>

        <div className="bg-[#0F172A] border-t border-white pt-2">
            <p className="text-white pt-2 pb-2 text-center">2026 Self-Care- BCA Final Year Project,President Institute of  computer Application (Gujarat University)</p>
        </div>
       </> 
    )

}
