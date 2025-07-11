import { IoSearchSharp } from "react-icons/io5";

export default function PhotoBackground(){
    return <div className= "bg-[url('./images/hero.jpg')] bg-auto bg-center bg-no-repeat w-[100%] h-60 flex flex-row justify-center items-center">
            <input type= "text" className="w-[20%] h-10 bg-amber-50 outline-none font-sans text-slate-700 font-normal focus:outline-none text-[20px] pl-2 placeholder:text-slate-700" placeholder="Search"/>
            <button className=" w-[4%] h-10 flex flex-col justify-center items-center text-[22px] bg-cyan-600 text-white active:bg-green-600 active:shadow-[0_0px_8px_rgba(1,1,1,0.2)]"><IoSearchSharp /></button>        
        </div>
}