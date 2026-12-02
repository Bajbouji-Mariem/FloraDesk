import { FetchData} from "./api.js";
import {AfficherCard} from "./ui.js"
import {pagination} from "./pagination.js"
const plants=await FetchData()
let search=document.querySelector(".search")
let categorie=document.getElementById("catégorieFlt")
let tri=document.getElementById("tri")
export function RechercherFilter(plants)
{
    let Recherch=document.querySelector(".search").value.toLowerCase().trim()
    let category=document.getElementById("catégorieFlt").value.toLowerCase().trim()
    let sort=document.getElementById("tri").value.toLowerCase().trim()
    //search 
    
    // let category=categorie.valeue.trim()
    // let filter=tri.value.trim()
    if(Recherch!=="")
    {
       let SearchRes=plants
       .filter(plant=>plant.name.toLowerCase().trim()===Recherch || plant.scientificName.toLowerCase().trim()===Recherch)
       if(SearchRes)
       {
        // pagination(SearchRes,1,6)
       }
    }
    if(category !=="")
    {
       let CategoryRes=plants
       .filter(plant=>plant.category.toLowerCase().trim()===category)
       if(CategoryRes)
       {
        console.log(CategoryRes)
       }
    }
    if(sort!=="")
    {
        let TriRes;
        if(sort==="croissant")
        {
               TriRes=[...plants].sort((a,b)=>a.name.localeCompare(b.name))
              AfficherCard(TriRes)
        }
        else if(sort==="décroissant")
        {
              TriRes=[...plants].sort((a,b)=>b.name.localeCompare(a.name))
              AfficherCard(TriRes)
        }
       
    }
   

}
search.addEventListener("input",()=>{
    
    RechercherFilter(plants)
})
categorie.addEventListener("change",()=>{
    
    RechercherFilter(plants)
})
tri.addEventListener("change",()=>{
    
    RechercherFilter(plants)
})