
import { chercherMeteo,FetchData, sauvegarder } from "./api.js";
import { pagination } from "./pagination.js";
import { Ajouter,SupprimerPlante,ActualiserStatistiques } from "./crud.js"
import { RechercherFilter } from "./Recherche.js";
import { AfficherCard } from "./ui.js";

// meteo par ville
const btnSearchVille=document.getElementById("btnSearch")
btnSearchVille.addEventListener("click",async ()=>{
    let ville=document.getElementById("paysSearch").value.toLowerCase().trim();  
    let result= await chercherMeteo(ville)
    console.log(result)
    let pay=document.getElementById("pay");
    let temp=document.getElementById("temp")
    let vent=document.getElementById("vent")
    let Précipitations=document.getElementById("Précipitations")
    if(result && result!=="")
    {
        pay.textContent=result.ville
        temp.textContent=result.temperature
        vent.textContent=result.vent
        Précipitations.textContent=result.precipitation
    }
})

// afficher les donnes
const plants=await FetchData()
sauvegarder(plants)
let LastId=plants.length
localStorage.setItem("lastId",JSON.stringify(LastId))

//afficer kpi
ActualiserStatistiques(plants)




//afficher les plantes dans grid 
pagination(plants,1,6)


let formAjouter=document.querySelector(".FormAjouter")
formAjouter.addEventListener("submit",(e)=>{
     e.preventDefault()
     Ajouter(formAjouter,plants)
})

//Rechercher et filter 
let search=document.querySelector(".search")
let categorie=document.getElementById("catégorieFlt")
let tri=document.getElementById("tri")
search.addEventListener("input",()=>{
    
    RechercherFilter(plants)
})
categorie.addEventListener("change",()=>{
    
    RechercherFilter(plants)
})
tri.addEventListener("change",()=>{
    
    RechercherFilter(plants)
})


///supprimer une plante
SupprimerPlante(plants)
