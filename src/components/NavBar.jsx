import {Link} from "react-router-dom"
import { MdLocalMovies } from "react-icons/md";
import { MdOutlineLocalMovies } from "react-icons/md";
import  { useRef, useEffect, useState } from 'react';
import { HiMenu, HiX } from 'react-icons/hi';
import MenuBox from "./MenuBox";
export default function NavBar(){
  let [isMenuActive, setIsMenuActive] = useState(false);

  const menuRef = useRef(null);

  // Close menu when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsMenuActive(false);
      }
    }

    // Bind the event listener
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      // Cleanup the event listener
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [menuRef]);

  console.log("isMenuActive ===>>>", isMenuActive);
  return(
    <div className="fixed w-[100%] shadow-[0_0px_10px_rgba(0,0,0,.5)] h-[4rem] flex flex-row justify-between items-center bg-white z-10">
        <div className="w-[200px] h-[2rem] flex flex-row justify-end items-center">
          {/* <img src="" alt="" /> */}
          <MdOutlineLocalMovies className="text-[35px] font-sans text-cyan-600 mr-1" />
          <span className="text-[26px] font-sans font-middle text-cyan-600"> Catalog-Z</span>
        </div>
        <div className="w-[25%] bfg-indigo-200 mr-20 hidden xl:flex flex-row justify-between max-md">
          <Link to="/" className="text-gray-500 font-normal  text-[18px] flex flex-col justify-center h-[3.5rem] font-sans active:text-violet-700 hover:text-cyan-600"><span>Photo</span></Link>
          <Link to="/video" className="text-gray-500 font-normal  text-[18px] flex flex-col justify-center h-[3.5rem] font-sans active:text-violet-700 hover:text-cyan-600"><span>Video</span></Link>
          <Link to="/about" className="text-gray-500 font-normal  text-[18px] flex flex-col justify-center h-[3.5rem] font-sans active:text-violet-700 hover:text-cyan-600"><span>About</span></Link>
          <Link to="/contact" className="text-gray-500 font-normal  text-[18px] flex flex-col justify-center h-[3.5rem] font-sans active:text-violet-700 hover:text-cyan-600"><span>Contact</span></Link>
        </div>
        <button type="submit" onClick={() => {setIsMenuActive(!isMenuActive) }} className="xl:hidden text-3xl mr-7 cursor-pointer" >{isMenuActive ? <><HiX/> <MenuBox ref={menuRef}/></>:  <HiMenu/> }</button>
    </div>
  )   
}  