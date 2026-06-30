import PhotoBackground from "./PhotoBackground"
import Pagination from "./Pagination"
import PhotoItem from "./PhotoItem"
import Footer from "./Footer"
import PhotoList from "../data/photo"
import { useState,useEffect } from "react"
export default function Photos(){
  
  // let imageLink = './images/img-02.jpg'
  // let productPhotos  = 
  let [search, setSearch] = useState("");
  let [pageCount, setPageCount] = useState(1);
  let [searchPhotoList, setSearchPhotoList] = useState(PhotoList);
  let [totalPage, setTotalPage] = useState(1);
  useEffect(() => {
    let filteredList = PhotoList.filter(data =>{
    return(data.name.includes(search))  // assuming data is a string
    });
    console.log("filteredList ===>>>",filteredList)
     setTotalPage(filteredList.length%10 == 0 ? filteredList.length/10 : Math.ceil((filteredList.length/10 )));
    filteredList = pageCount ? filteredList.slice((pageCount-1)*10,pageCount*10) : filteredList;
    setSearchPhotoList(filteredList);
    
  }, [search,pageCount,setTotalPage]);
  console.log("search ====>>>>",search,totalPage)
  return <div className="h-200 w-[100%]">
    <PhotoBackground isSearchBar= {true} setSearch={setSearch}/>
      <div className="flex flex-col items-center w-[100%]">
        <div className="flex flex-row justify-between w-[98%] h-[8rem] items-end bg-famber-200">
          <span className="text-cyan-600 font-medium font-sans text-[20px] sm:text-[28px] pb-2.5">Latest Photos</span>
          <div className="text-cyan-600 w-[100px] pb-2.5 flex flex-row h-[3rem] items-center justify-end">
            <span>Page </span><input className="w-[20%] text-center ml-[6px] bg-gray-300 mr-[6px] outline-gray-300 outline-[2.5px] focus:outline-blue-500" value={pageCount} onChange= {(e) => {setPageCount(e.target.value)}} /><span>of {totalPage}</span> 
          </div>
        </div>
        <div className="text-cyan-600 flex flex-wrap  gap-4 w-[98%] justify-center sm:justify-between">
          {
            
            searchPhotoList.length ?  searchPhotoList.map((photoData, idx) => {
              return <PhotoItem key={idx} photoData={photoData} image= {photoData.image}/>
            })
              :"Data No Found..."
          }
          
        </div>
        <Pagination setPageCount= {setPageCount} pageCount={pageCount} totalPage= {totalPage}  />
      </div>
      <Footer/>
  </div>
} 