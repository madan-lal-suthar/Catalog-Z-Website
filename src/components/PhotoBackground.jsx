import { useState } from "react";
import { IoSearchSharp } from "react-icons/io5";

export default function PhotoBackground({isSearchBar,setSearch}){
    let [searchValue,setSearchValue] = useState(""); 
    return <div
            className="w-[100%] sm:w-full h-[300px] bg-no-repeat bg-cover bg-center flex justify-center items-center"
            style={{ backgroundImage: "url('src/images/hero.jpg')" }}
        >
           { isSearchBar ? 
                <>
                <input type= "text" value= {searchValue} onChange={(e) => {setSearchValue(e.target.value)}} className="w-[200px] sm:w-[300px] lg:w-[350px] h-10 bg-amber-50 outline-none font-sans text-slate-700 font-normal focus:outline-none text-[20px] pl-2 placeholder:text-slate-700" placeholder="Search"/>
                <button onClick={() => { setSearch(searchValue)}} className="w-[40px] sm:w-[50px]  h-10 flex flex-col justify-center items-center text-[22px] bg-cyan-600 text-white active:bg-green-600 active:shadow-[0_0px_8px_rgba(1,1,1,0.2)]"><IoSearchSharp /></button>                   
                </> 
            : ""
            } 
        </div>
}