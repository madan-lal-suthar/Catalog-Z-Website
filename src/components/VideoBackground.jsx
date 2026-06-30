
import { IoSearchSharp } from "react-icons/io5";
import { TbPlayerPauseFilled,TbPlayerPlayFilled } from "react-icons/tb";
import { useState } from "react";

export default function VideoBackground({setSearch}){
   let [searchValue,setSearchValue] = useState("");  
   return <div className="w-[100%] h-100 flex flex-row justify-center items-center relative overflow-hidden">
              <video autoPlay
                    muted
                    loop
                    className="fixed top-0 left-0 w-full h-100 object-cover z-[-3]"
                >
                    <source src='src/images/hero.mp4' type="video/mp4" />
                    Your browser does not support the video tag.
                </video>
                        <button className="text-white text-2xl fixed right-2 top-90 z-[-2]">
                            <TbPlayerPauseFilled />
                            {/* <TbPlayerPlayFilled /> */}
                        </button>

            <input type= "text" value= {searchValue} onChange={(e) => {setSearchValue(e.target.value)}} className="w-[200px] sm:w-[300px] lg:w-[350px] h-10 bg-amber-50 outline-none font-sans text-slate-700 font-normal focus:outline-none text-[20px] pl-2 placeholder:text-slate-700" placeholder="Search"/>
                <button onClick={() => { setSearch(searchValue)}} className="w-[40px] sm:w-[50px]  h-10 flex flex-col justify-center items-center text-[22px] bg-cyan-600 text-white active:bg-green-600 active:shadow-[0_0px_8px_rgba(1,1,1,0.2)]"><IoSearchSharp /></button>          
        </div>
}