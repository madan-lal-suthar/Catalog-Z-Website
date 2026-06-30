import {Link }from "react-router-dom";
export default function MenuBox() {
  return ( 
    <div className="fixed w-[200px] h-[20rem] xl:hidden top-17 right-0.5 flex flex-row justify-start bg-white shadow-[0_0px_10px_rgba(0,0,0,.5)] z-10">
      <div className="w-[100%] h-[14rem] bfg-indigo-200 flex flex-col justify-between items-start ml-4 mr-3">
        <Link to="/" className="text-gray-500 font-normal text-[18px] flex flex-col justify-center h-[3.5rem] font-sans active:text-violet-700 hover:text-cyan-600"><span>Photo</span></Link>
        <Link to="/video" className="text-gray-500 font-normal text-[18px] flex flex-col justify-center h-[3.5rem] font-sans active:text-violet-700 hover:text-cyan-600"><span>Video</span></Link>
        <Link to="/about" className="text-gray-500 font-normal text-[18px] flex flex-col justify-center h-[3.5rem] font-sans active:text-violet-700 hover:text-cyan-600"><span>About</span></Link>
        <Link to="/contact" className="text-gray-500 font-normal text-[18px] flex flex-col justify-center h-[3.5rem] font-sans active:text-violet-700 hover:text-cyan-600"><span>Contact</span></Link>
      </div>
    </div>
  );
}