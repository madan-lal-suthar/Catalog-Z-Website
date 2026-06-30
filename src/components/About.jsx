import PhotoBackground from "./PhotoBackground"
import { IoIosPhonePortrait } from "react-icons/io";
import { LuMonitor } from "react-icons/lu";
import { FaPhotoVideo } from "react-icons/fa";
import Footer from "./Footer"

export default function home(){
  return <div className="w-[100%] flex flex-col items-center">
    <PhotoBackground/>
    <div className="h-[9rem] w-[98%] text-cyan-600 text-[25px] sm:text-[33px] font-middle font-sans flex flex-col justify-end">
        <span className="pb-5">
          About Catalog-Z Website Template
        </span>
    </div>
    <div className="w-[98%] h-[50rem] sm:h-[30rem] flex flex-col sm:flex-row justify-between ">
      <img src="src/images/about.jpg" alt="" className="w-[100%] sm:w-[40%] sm:h-[20rem] lg:h-[30rem]" />
      <div className="sm:w-[55%] text-gray-400 text-[18px] font-sans">
        <p className="mb-6">
          You may support TemplateMo website by making <a href="" className="text-blue-500 hover:text-cyan-600">a small contribution</a> via PayPal. This will be helpful for us. We hope you like this Catalog-Z photo / video template for your website. We are making new templates regularly for you. Please come back and visit our <a href="" className="text-blue-500 hover:text-cyan-600">TemplateMo website</a> again.
        </p > 
        <p className="mb-6">
          Credits go to Pexels an d Unsplash for photos and video used in this template. Catalog-Z is free Bootstrap 5 Alpha 2 HTML Template designed for video and photo websites.
        </p>
        <p>
          You are <span className="font-semibold">allowed</span> to use this template for your commercial or non-commercial websites. You can integrate it with any kind of CMS website. You are <span className="font-semibold">NOT allowed</span> to redistribute the downloadable template ZIP file on any template collection website. Please contact us for more information. Thank you.
        </p>
      </div>
    </div>
    <div className="flex flex-col sm:flex-row justify-between items-center w-[98%] h-[53rem] sm:h-[28rem] mt-10">
      <div className="w-[100%] sm:w-[48%] flex flex-col justify-between h-[26rem] sm:h-[20rem]">
        <span className="text-cyan-600 text-[25px] sm:text-[33px] font-middle font-sans">
          Left side of 2-Column content
        </span>
        <p className="text-gray-400 text-[18px] font-sans">
          Pellentesque urna odio, scelerisque eu mauris vitae, vestibulum sodales neque. Ut augue justo, tincidunt nec aliquet ac, cursus vel augue. Suspendisse vel quam imperdiet, sodales tellus sed, ullamcorper lorem.
        </p>
        <p className="text-gray-400 text-[18px] font-sans">
          Pellentesque urna odio, scelerisque eu mauris vitae, vestibulum sodales neque. Ut augue justo, tincidunt nec aliquet ac, cursus vel augue. Suspendisse vel quam imperdiet, sodales tellus sed, ullamcorper lorem.
        </p>
      </div>
      <div className="w-[100%] sm:w-[48%] flex flex-col justify-between h-[25rem] sm:h-[20rem]">
        <span className="text-cyan-600 text-[25px] sm:text-[33px] font-middle font-sans">
          Right-side Title goes here
        </span>
        <p className="text-gray-400 text-[18px] font-sans">
          Pellentesque urna odio, scelerisque eu mauris vitae, vestibulum sodales neque. Ut augue justo, tincidunt nec aliquet ac, cursus vel augue. Suspendisse vel quam imperdiet, sodales tellus sed, ullamcorper lorem.
        </p>
        <p className="text-gray-400 text-[18px] font-sans">
          Pellentesque urna odio, scelerisque eu mauris vitae, vestibulum sodales neque. Ut augue justo, tincidunt nec aliquet ac, cursus vel augue. Suspendisse vel quam imperdiet, sodales tellus sed, ullamcorper lorem.
        </p>
      </div>
    </div>
    <div className="flex flex-col sm:flex-row justify-between w-[98%] h-[107rem] sm:h-[35rem] md:h-[40rem] sm:items-start mt-14 sm:mt-0">
      <div className="h-[35rem] sm:h-[40rem] xl:h-[35rem]  w-[100%] sm:w-[31.5%] flex flex-col">
        <div className="border-[1px] text-7xl border-cyan-600 self-center w-[180px] h-[10rem] flex flex-row justify-center items-center text-cyan-600 mb-6"><LuMonitor />
        </div>
        <p className="text-cyan-600 text-[25px] sm:text-[33px] font-middle font-sans mb-6">Three-column title one</p>
        <div className="text-gray-400 text-[18px] font-sans mb-6">Integer tristique arcu scelerisque mauris posuere convallis. Fusce egestas ipsum sapien, hendrerit ultricies nisi viverra eget. Vestibulum in tortor eget elit rutrum interdum.</div>
        <div className="text-gray-400 text-[18px] font-sans mb-6">Cras auctor velit urna, et feugiat ex tincidunt ut. Sed viverra, elit at pulvinar tristique, sem quam vehicula dolor, sed scelerisque augue mauris non dolor.</div>
      </div>
      <div className="h-[35rem] sm:h-[35rem] sm:w-[31.5%] flex flex-col ">
        <div className="border-[1px] text-7xl border-cyan-600 self-center w-[180px] h-[10rem] flex flex-row justify-center items-center text-cyan-600 mb-6"><IoIosPhonePortrait /></div>
        <p className="text-cyan-600 text-[25px] sm:text-[33px] font-middle font-sans mb-6">Title two of three-column</p>
        <div className="text-gray-400 text-[18px] font-sans mb-6">Donec nec est tincidunt, rhoncus nulla sit amet, imperdiet augue. Phasellus sodales placerat ipsum ac auctor. Mauris molestie blandit turpis. Mauris ante tellus, feugiat nec metus non, bibendum semper velit.</div>
        <div className="flex flex-row justify-center items-end">
          <button className="w-[150px] h-[3rem] bg-teal-600 text-white rounded-md text-[20px] active:shadow-[0px_0px_10px_rgba(0,153,153,0.5)]">Read More</button>
        </div>
      </div>
      <div className="h-[35rem] sm:h-[35rem] sm:w-[31.5%] flex flex-col">
        <div className="border-[1px] text-7xl border-cyan-600 self-center w-[180px] h-[10rem] flex flex-row justify-center items-center text-cyan-600 mb-7"><FaPhotoVideo /></div>
        <p className="text-cyan-600 text-[25px] sm:text-[33px] font-middle font-sans mb-6">Third Title goes here</p>
        <div className="text-gray-400 text-[18px] font-sans mb-6">Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Donec nec est tincidunt, rhoncus nulla sit amet, imperdiet augue.</div>
        <div className="text-gray-400 text-[18px] font-sans mb-6">Phasellus sodales placerat ipsum ac auctor. Mauris molestie blandit turpis. Mauris ante tellus, feugiat nec metus non, bibendum semper velit.</div>
      </div>
    </div> 
    <Footer/>
  </div>
} 