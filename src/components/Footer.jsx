import { FaFacebook } from "react-icons/fa6";
import { FaTwitter } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { IoLogoInstagram } from "react-icons/io5";

export default function Footer(){
  return <div className="flex flex-col items-center justify-evenly h-[45rem] sm:h-[22rem] w-[100%] bg-gray-100">
    <div className="flex flex-col sm:flex-row justify-around w-[98%] sm:w-[80%] lg:w-[60%]  h-[35rem] sm:h-[13rem]">
      <div className="flex flex-col justify-between items-center sm:items-start w-[100%] h-[9rem] sm:w-[37%] sm:h-[14rem] md:h-[11rem]">
        <span className="text-cyan-600 text-[22px] font-sans">
        About Catalog-Z
        </span>
        <p className="font-sans font-light text-gray-400 text-center sm:text-start">
          Catalog-Z is free <span className="text-blue-600 hover:text-cyan-600">Bootstrap 5</span> Alpha 2 HTML Template for video and photo websites. You can freely use this TemplateMo layout for a front-end integration with any kind of CMS website.
        </p>
      </div>
      <div className="flex flex-col sm:justify-between w-[98%] sm:w-[20%] h-[8rem] sm:h-[9rem]">
        <p className="text-cyan-600 text-[22px] font-middle sm:self-start font-sans self-center h-[2rem]">
        Our Links
        </p>
        <p className="font-sans font-light text-gray-400 flex flex-row w-[100%] justify-around items-end sm:items-start sm:flex-col h-[4rem] sm:h-[6.5rem]">
          <div className="flex flex-col">
            <span className="hover:text-cyan-600">Advertise</span> 
            <span className="hover:text-cyan-600">Support</span>
          </div>
          <div className="flex flex-col">
            <span className="hover:text-cyan-600">Our Company</span>
            <span className="hover:text-cyan-600">Contact</span>
          </div>
        </p>
      </div>
      <div className="flex flex-col justify-between w-[100%] sm:w-[30%] h-[6rem] sm:h-[10rem] ">
          <div className="flex flex-row justify-evenly sm:justify-between w-[100%] h-[3rem] ">
            <button className="bg-white w-[35px] md:w-[43px] h-9 md:h-10 text-gray-600 hover:bg-cyan-600 hover:text-white flex flex-col justify-center items-center cursor-pointer"><FaFacebook /></button><br/>      
            <button className="bg-white w-[35px] md:w-[43px] h-9 md:h-10 text-gray-600 hover:bg-cyan-600 hover:text-white flex flex-col justify-center items-center cursor-pointer"><FaTwitter /></button><br/>      
            <button className="bg-white w-[35px] md:w-[43px] h-9 md:h-10 text-gray-600 hover:bg-cyan-600 hover:text-white flex flex-col justify-center items-center cursor-pointer"><IoLogoInstagram /></button><br/>            
            <button className="bg-white w-[35px] md:w-[43px] h-9 md:h-10 text-gray-600 hover:bg-cyan-600 hover:text-white flex flex-col justify-center items-center cursor-pointer"><FaLinkedin /></button><br/>            
          </div>
            <div className="font-sans font-light text-gray-400 flex sm:flex-col justify-evenly h-8 items-end">
              <span className="hover:text-cyan-600">Terms of Use</span>
              <span className="hover:text-cyan-600">Privacy Policy</span>
            </div>
        </div>
    </div>
    <div className="flex flex-col sm:flex-row text-center justify-evenly sm:justify-between w-[100%] sm:w-[80%] md:w-[70%]  lg:w-[55%] h-[3rem] text-gray-400">
      <p>Copyright 2025 Catalog-Z Company. All rights reserved.</p>
      <p>Designed by Madan Suthar</p>
    </div>
  </div>
}