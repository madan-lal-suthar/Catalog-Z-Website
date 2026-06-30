import { FaFacebook } from "react-icons/fa6";
import { FaTwitter } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import PhotoBackground from "./PhotoBackground"
import Footer from "./Footer"
import { IoMail } from "react-icons/io5";
import { BsFillTelephoneFill } from "react-icons/bs";
import { TbWorld } from "react-icons/tb";
import {useState} from "react"

export default function Contact(){
  let [contactDetail,setContactDetail] = useState({name: "",email: "", subject: "", message: ""})
  let submitContact = (e) => {
    e.preventDefault();
    console.log("contactDetail ====>>>",contactDetail)
    setContactDetail({name: "",email: "", subject: "", message: ""})
  }

  return <div className="w-[100%] flex flex-col items-center">
    <PhotoBackground/>
    <div className="h-[100rem] sm:h-[45rem] w-[98%] flex flex-col sm:flex-row justify-between items-center">
      <div className= "h-[34rem] w-[100%] sm:w-[30.5%]">
        <div className="text-[25px] sm:text-[32px] text-cyan-600 font-sans font-medium mb-7 mt-5 sm:mb-14">Contact Page</div>
        <form onSubmit={(e) => {submitContact(e)}} className= "flex flex-col justify-between sm:items-end text-cyan-600 h-[28rem]">
            <input value={contactDetail.name} onChange={(e) => {setContactDetail({...contactDetail,name: e.target.value})}} type="text" placeholder="Name" className="outline-none border-1 border-gray-300 h-11 sm:w-[86%] pl-3"/>
            <input value={contactDetail.email} onChange={(e) => {setContactDetail({...contactDetail,email: e.target.value})}} type="text" placeholder="Email" className="outline-none border-1 border-gray-300 h-11 sm:w-[86%] pl-3"/>
            <input value={contactDetail.subject} onChange={(e) => {setContactDetail({...contactDetail,subject: e.target.value})}} type="text" placeholder="Subject" className="outline-none border-1 border-gray-300 h-11 sm:w-[86%] pl-3"/>
            <textarea value={contactDetail.message} onChange={(e) => {setContactDetail({...contactDetail,message: e.target.message})}}  type="text" placeholder="Message" className="outline-none border-1 border-gray-300 h-28 sm:w-[86%] pl-3 resize-none overflow-y-auto"/>
            <button type="submit" className="w-[100px]  h-[3rem] bg-cyan-600 text-white rounded-md text-[20px] active:shadow-[0px_0px_10px_rgba(0,153,153,0.5)] self-center sm:self-end xl:self-end">Send</button>
        </form>
      </div>
      <div className="h-[34rem] w-[100%] sm:w-[30.5%]">
        <div className="text-[25px] sm:text-[32px] text-cyan-600 font-sans font-medium mb-7 mt-9 sm:mt-0 sm:mb-14">Our Address</div>
        <div className= "flex flex-col justify-between h-[23rem]">
          <p className="font-sans font-light text-gray-400"> 
            Quisque eleifend mi et nisi eleifend pretium. Duis porttitor accumsan arcu id rhoncus. Praesent fermentum venenatis ipsum, eget vestibulum purus.
          </p >
          <p className="font-sans font-light text-gray-400">
            Nulla ut scelerisque elit, in fermentum ante. Aliquam congue mattis erat, eget iaculis enim posuere nec. Quisque risus turpis, tempus in iaculis.
          </p>
          <p className="font-sans font-light text-gray-400">
            120-240 Fusce eleifend varius tempus <br/>
            Duis consectetur at ligula 10660
          </p>
          <div className="flex flex-col justify-between h-26 text-gray-400">
              <span className="flex flex-row"><IoMail className="mr-3 text-[20px]" /> Email: info@company.com</span>
              <span className="flex flex-row"><BsFillTelephoneFill className="mr-3 text-[20px]"/>Tel: 010-020-0340</span>
              <span className="flex"><TbWorld className="mr-3 text-[20px]"/>URL: www.company.com</span>
          </div>
        </div>
      </div>
      <div className="h-[34rem] w-[100%] sm:w-[30.5%] ">
        <div className="text-[25px] sm:text-[32px] text-cyan-600 font-sans font-medium mb-7 sm:mb-14">Our Address</div>
          <iframe className="h-[23rem] w-full" src="https://maps.google.com/maps?q=Av.+L%C3%BAcio+Costa,+Rio+de+Janeiro+-+RJ,+Brazil&t=&z=13&ie=UTF8&iwloc=&output=embed" frameborder="0" scrolling="no" marginheight="0" marginwidth="0"></iframe>
      </div>
    </div>
     <div className="h-[125rem] sm:h-[40rem] w-[98%] flex flex-col sm:flex-row justify-between items-start mb-14 sm:mb-0">
      <div className="h-[28rem] sm:h-[32rem] w-[100%] sm:w-[23.5%] flex flex-col justify-between">
        <img src="src/images/people-1.jpg" alt="photo"/>
        <scan className="text-[28px] sm:text-[36px] font-sans font-medium text-cyan-600">Ryan White</scan>
        <scan className="text-[20px] font-sans font-normal text-fuchsia-700">Chief Executive Officer</scan>
        <p className="font-sans font-light text-gray-400">
          Mauris ante tellus, feugiat nec metus non, bibendum semper velit. Praesent laoreet urna id tristique fermentum. Morbi venenatis dui quis diam mollis pellentesque.
        </p>  
        <div className="flex flex-row justify-between w-[150px] h-9">
          <button className="bg-gray-200 w-[40px] text-gray-600 flex flex-col justify-center items-center cursor-pointer"><FaFacebook /></button>      
          <button className="bg-gray-200 w-[40px] text-gray-600 flex flex-col justify-center items-center cursor-pointer"><FaTwitter /></button>      
          <button className="bg-gray-200 w-[40px] text-gray-600 flex flex-col justify-center items-center cursor-pointer"><FaLinkedin /></button>             
        </div>
      </div>
      <div className="h-[28rem] sm:h-[32rem] w-[100%] sm:w-[23.5%] flex flex-col justify-between">
        <img src="src/images/people-2.jpg" alt="photo"/>
        <scan className="text-[28px] sm:text-[36px] font-sans font-medium text-cyan-600">Catherine Pinky</scan>
        <scan className="text-[20px] font-sans font-normal text-fuchsia-700">Chief Marketing Officer</scan>
        <p className="font-sans font-light text-gray-400">
          Mauris ante tellus, feugiat nec metus non, bibendum semper velit. Praesent laoreet urna id tristique fermentum. Morbi venenatis dui quis diam mollis pellentesque.
        </p>  
        <div className="flex flex-row justify-between w-[150px] h-9">
          <button className="bg-gray-200 w-[40px] text-gray-600 flex flex-col justify-center items-center cursor-pointer"><FaFacebook /></button>      
          <button className="bg-gray-200 w-[40px] text-gray-600 flex flex-col justify-center items-center cursor-pointer"><FaTwitter /></button>      
          <button className="bg-gray-200 w-[40px] text-gray-600 flex flex-col justify-center items-center cursor-pointer"><FaLinkedin /></button>          
        </div>
      </div>
      <div className="h-[28rem] sm:h-[32rem] w-[100%] sm:w-[23.5%] flex flex-col justify-between">
        <img src="src/images/people-3.jpg" alt="photo"/>
        <scan className="text-[28px] sm:text-[36px] font-sans font-medium text-cyan-600">Johnny Brief</scan>
        <scan className="text-[20px] font-sans font-normal text-fuchsia-700">Accounting Executive</scan>
        <p className="font-sans font-light text-gray-400">
          Mauris ante tellus, feugiat nec metus non, bibendum semper velit. Praesent laoreet urna id tristique fermentum. Morbi venenatis dui quis diam mollis pellentesque.
        </p>  
        <div className="flex flex-row justify-between w-[150px] h-9">
          <button className="bg-gray-200 w-[40px] text-gray-600 flex flex-col justify-center items-center cursor-pointer"><FaFacebook /></button>      
          <button className="bg-gray-200 w-[40px] text-gray-600 flex flex-col justify-center items-center cursor-pointer"><FaTwitter /></button>      
          <button className="bg-gray-200 w-[40px] text-gray-600 flex flex-col justify-center items-center cursor-pointer"><FaLinkedin /></button> 
        </div>
      </div>
      <div className="h-[28rem] sm:h-[32rem] w-[100%] sm:w-[23.5%] flex flex-col justify-between">
        <img src="src/images/people-4.jpg" alt="photo"/>
        <scan className="text-[28px] sm:text-[36px] font-sans font-medium text-cyan-600">George Nelson</scan>
        <scan className="text-[20px] font-sans font-normal text-fuchsia-700">Creative Art Director #C69</scan>
        <p className="font-sans font-light text-gray-400">
          Mauris ante tellus, feugiat nec metus non, bibendum semper velit. Praesent laoreet urna id tristique fermentum. Morbi venenatis dui quis diam mollis pellentesque.
        </p>  
        <div className="flex flex-row justify-between w-[150px] h-9">
          <button className="bg-gray-200 w-[40px] text-gray-600 flex flex-col justify-center items-center cursor-pointer"><FaFacebook /></button>      
          <button className="bg-gray-200 w-[40px] text-gray-600 flex flex-col justify-center items-center cursor-pointer"><FaTwitter /></button>      
          <button className="bg-gray-200 w-[40px] text-gray-600 flex flex-col justify-center items-center cursor-pointer"><FaLinkedin /></button>            
        </div>
      </div>
     </div>
     <Footer/>
  </div>
} 