import {Link} from "react-router-dom"
export default function NavBar(){
  return(
    <div className="w-[100%] shadow-[0_0px_10px_rgba(0,0,0,.5)] h-[4rem] flex flex-row justify-between items-center static">
        <div className="w-[10%] h-[2rem flex flex-row justify-end">
          {/* <img src="" alt="" /> */}
          <span className="text-[22px] font-sans font-middle text-cyan-600">Catalog-Z</span>
        </div>
        <div className="w-[25%] h-[1.2rem] bfg-indigo-200 mr-20 flex flex-row justify-between">
          <Link to="/" className="text-gray-400 font-semibold text-[18px] font-sans active:text-violet-700 hover:text-cyan-600">Photos</Link>
          <Link to="/video" className="text-gray-400 font-semibold text-[18px] font-sans active:text-violet-700 hover:text-cyan-600">Video</Link>
          <Link to="/about" className="text-gray-400 font-semibold text-[18px] font-sans active:text-violet-700 hover:text-cyan-600">About</Link>
          <Link to="/contact" className="text-gray-400 font-semibold text-[18px] font-sans active:text-violet-700 hover:text-cyan-600">Contact</Link>
        </div>
    </div>
  )   
}  