import { FetchData} from "./api.js";
import {AfficherCard} from "./ui.js"
import {pagination} from "./pagination.js"

export function RechercherFilter(plants)
{
    let Recherch=document.querySelector(".search").value.toLowerCase().trim()
    let category=document.getElementById("catégorieFlt").value.toLowerCase().trim()
    let sort=document.getElementById("tri").value.toLowerCase().trim()
    //search 
    let result=[...plants]

    if(Recherch!=="")
    {
        result=result
       .filter(plant=>plant.name.toLowerCase().includes(Recherch) || plant.scientificName.toLowerCase().includes(Recherch))
      
    }
    if(category !== "")
    {
       result=result
       .filter(plant=>plant.category.toLowerCase()===category)
    }
    if(sort!=="")
    {
       switch(sort)
       {
        case "croissant"    : result=[...result].sort((a,b)=>a.name.localeCompare(b.name));break;
        case "décroissant"  : result=[...result].sort((a,b)=>b.name.localeCompare(a.name));break;
        case "croissantp"   :  result=[...result].sort((a,b)=>a.price-b.price);break;
        case "décroissantp" :  result=[...result].sort((a,b)=>b.price-a.price);break;
        case "croissantq"   :  result=[...result].sort((a,b)=>a.quantity-b.quantity);break;
        case "décroissantq" :  result=[...result].sort((a,b)=>b.quantity-a.quantity);break;
        default             : result=result
       }
        
       
    }
    if(result.length==0)
    {
         document.querySelector(".messageRecherch").textContent="« Aucune Plante Correspendant... »" 
         
        
    }
    else 
    {
       document.querySelector(".messageRecherch").textContent=""
       
         
    }
    pagination(result,1,6)
    console.log("sort value :",sort)
} 
