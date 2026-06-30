export default function PhotoItem({photoData, image}){
  // let image = "https://picsum.photos/200/300";
  // let f = `relative bg-center overflow-hidden w-[440px] h-[14.5rem] bg-cover bg-[url('${image}')] bg-no-repeat`
  return  <div className="w-[100%] sm:w-[47%] lg:w-[32%] h-[17rem] mt-[40px] flex flex-col justify-between">
              <div
                className="relative bg-center overflow-hidden w-[100%] h-[14.5rem] bg-cover bg-no-repeat"
                style={{ backgroundImage: `url(${image})` }}
              >
            <div className="absolute opacity-0 hover:opacity-100 inset-0 hover: bg-black/30 flex flex-row justify-center items-center">
              <div className="group transition duration-500 ease-in-out scale-[4.1] hover:scale-[2.8] hover:border hover:border-white pt-6 pb-6 pl-12 pr-12 text-white">
                <div className="absolute opacity-0 hover:opacity-100 inset-0 hover: bg-black/30 flex flex-row justify-center items-center">
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-[18px] font-sans"> {photoData.name} </span> 
                </div>
            </div>
            </div>
            </div>
            <div className="flex flex-row justify-between">
              <span className= "text-neutral-300 text-[17px]">
                {photoData.date}
              </span>
              <span className= "text-neutral-400 text-[18px]">
                {photoData.views} Views
              </span>
            </div>
          </div>
}