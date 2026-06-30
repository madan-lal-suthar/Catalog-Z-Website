import {useEffect,useState} from "react";
export default function Pagination({setPageCount,pageCount,totalPage}){
  let [pagePoint,setPagePoint] = useState([]);
  useEffect(() => {
    let list = []
    for(let i = 1; i <= totalPage; i++){
      list.push(i)
    }
    setPagePoint(list)
  },[totalPage])

  let pointButtonFun = (pointData) => {
      setPageCount(pointData)  
  } 
  return<div className= "flex flex-row justify-between w-[98%] h-[12rem] items-center">
    <button onClick= {() => {setPageCount( pageCount > 1 ? pageCount-1 : 1)}} className={`w-[100px] sm:w-[150px] h-[3rem] ${ pageCount == 1 ? "bg-teal-300 text-white" : "bg-teal-600 text-white"} text-[20px] rounded-md active:shadow-[0px_0px_10px_rgba(0,153,153,0.5)]`}> Previous</button>
    <div className="w-[50%] hidden lg:flex flex-row justify-center ">
      {
        pagePoint.map((pointData,idx ) => {
          let isActive = pageCount == pointData;
          return <button onClick={() => {pointButtonFun(pointData)}} key= {idx} className={`w-[50px] ${ isActive ? " bg-teal-600 text-white" : "hover:bg-teal-600 hover:text-white  bg-zinc-100 text-neutral-400"} h-[3rem] rounded-md mr-3 text-[20px] active:shadow-[0px_0px_10px_rgba(0,153,153,0.5)]`} > {pointData}</button>
        })
      }
      {/* <button className="w-[50px] h-[3rem] rounded-md bg-zinc-100 text-neutral-400 text-[20px] active:shadow-[0px_0px_10px_rgba(0,153,153,0.5)]"> 2</button> */}
    </div>
    <button onClick= {() => {setPageCount(pageCount+1)}} className={`w-[100px] sm:w-[150px] h-[3rem] ${ pageCount == totalPage ? "bg-teal-300 text-white" : "bg-teal-600 text-white"} rounded-md text-[20px] active:shadow-[0px_0px_10px_rgba(0,153,153,0.5)]`}> Next</button>
  </div>
}