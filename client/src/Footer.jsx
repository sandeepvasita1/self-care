import React from "react";
import {Link} from "react-router-dom";

export default function Footer()
{
    return(
        <div className="bg-[#0F172A] flex">
            <div className=" "><span className="text-white font-bold text-2xl">Self</span><span className="text-[#38BDF8] text-2xl font-bold">-Care</span>
            <p className="h-50 w-40 text-white pt-5">Find trusted doctors,
                book appointments online and keep your
                  health records in one secure place.</p>
                  <p className="text-2xl"><Link  to="https://www.instagram.com/sandeepvasita1/"><i className="fa-brands fa-instagram text-pink-800 text-2xl"></i></Link>
                  <Link  to="https://www.instagram.com/sandeepvasita1/"><i className="pl-5 fa-brands fa-twitter fa-canvas-roomy  text-blue-600 text-2xl"></i></Link>
                  <Link><i className="pl-5 fa-brands fa-facebook fa-canvas-roomy text-blue-900 text-2xl"></i></Link>
                  </p>
                  </div>
                  <div className="">
                    <p className="text-1x2 text-white font-bold pt-5">Platform</p>
                    <ul className="text-white pt-5 w-50">
                        <Link to="/"><li>Home</li></Link>
                        <Link to="/"><li>Find Doctor</li></Link>
                        <Link to="/"><li>Services</li></Link>
                        <Link to="/"><li>Health Articless</li></Link>
                         <Link to="/"><li>About Us</li></Link>
                          <Link to="/"><li>Contact</li></Link>
                    </ul>
                    
                  </div>

        </div>
       </> 
    )

}
