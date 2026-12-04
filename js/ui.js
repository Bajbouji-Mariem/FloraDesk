export function AfficherCard(plants){

    let gird=document.querySelector(".gridPlants");
    gird.innerHTML=plants.map(plant=>{
        const {image,id,name,scientificName,category,quantity,price}=plant
        
        return `<div class="card flex items-start flex-col  relative shadow-sm border border-gray-400/30 rounded-lg text-sm   h-auto" data-id=${id} >
           <span class="${quantity<=5?'bg-red-300/80 flex p-2  justify-center items-center gap-[2px]  w-[55%] rounded-xl absolute font-semibold text-xs top-1 right-1':''}">${quantity<=5?'<span>stock critique </span><img src="images/attention.svg" class="w-4"/>':''}</span>
           <img src=${image} class="w-full h-35 object-fit rounded-t"/>
        
           <div class="p-3 w-full md:p-0 relative">
            <h2 class="text-lg md:text-md font-semibold md:mt-2 md:p-[3px] ">${name}</h2>
           <h2 class="md:text-xs p-[3px] ">${scientificName}</h2>
           <p class="text-gray-500 p-[3px] text-xs" >${category}</p>
          <div class=" flex w-full  md:flex-col">
           <div class=" w-[40%] flex items-center   md: md:w-full   p-[3px]">
           <div class="flex  w-full  gap-3 md:flex-row md:justify-between"><p class="${quantity<=5?'text-red-600 ':''} font-bold">Qté : ${quantity}</p><p>${price}DH</p></div>
           </div>
           <div class="p-[3px] flex  w-[60%] items-end  md:justify-center gap-2  md:w-full">
           <button data-id=${id} class="Edit w-[50%] text-xs  md:text-md border p-1 rounded flex justify-center items-center gap-2 cursor-pointer border-green-700 text-green-700 bg-green-200/30 hover:bg-green-200"><i class="fa-solid fa-pen "></i>Modifier </button>
           <button data-id=${id}  class="Remove w-[50%] text-xs md:text-md border p-1 rounded flex justify-center items-center gap-2 cursor-pointer border-red-700 text-red-700 bg-red-100/30 hover:bg-red-200"><i class="fa-solid fa-trash"></i>Supprimer</button>
           </div>
          </div>
           </div>
        

        </div>`
         
    }).join("")

}