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
        if(sort==="croissant")
        {
               result=[...result].sort((a,b)=>a.name.localeCompare(b.name))
               
        }
        else if(sort==="décroissant")
        {
              result=[...result].sort((a,b)=>b.name.localeCompare(a.name))
              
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
    pagination(result,1,10)
}
