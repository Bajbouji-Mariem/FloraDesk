
import { chercherMeteo,FetchData, sauvegarder } from "./api.js";
import { pagination } from "./pagination.js";
import {Ajouter} from "./crud.js"
import { RechercherFilter } from "./Recherche.js";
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
// console.log(plants)

//DashBoard
let refTotal=document.querySelector(".totalRef")
let Quantite=document.querySelector(".quantite")
let valeur=document.querySelector(".valeurFn")
refTotal.textContent=plants.length
Quantite.textContent=plants.reduce((total,plant)=>{
    return total+=plant.quantity
},0).toLocaleString("fr-FR")
valeur.textContent=plants.reduce((total,plant)=>{
    return total+=(plant.quantity*plant.price)
},0).toLocaleString("fr-FR")+"DH"

//afficher les plantes dans grid 
pagination(plants,1,6)

//remplir les select 
let CategoryAjouter=document.getElementById("categorie");
let ExpositionAjouter=document.getElementById("exposition")
let categorieTri=document.getElementById("catégorieFlt")
RemplirCategory(CategoryAjouter)
RemplirCategory(categorieTri)
RemplirExposition(ExpositionAjouter)
function RemplirCategory(select)
{
    let categorie=new Set()
    plants.forEach(plant => {
        if(plant.category)
        {
            categorie.add(plant.category)
        }
    });
    categorie.forEach(cat=>{
        let option=document.createElement("option")
        option.value=cat
        option.textContent=cat
        select.append(option)
    })

}
function RemplirExposition(select)
{
    let exposition=new Set()
    plants.forEach(plant => {
        if(plant.exposition)
        {
            exposition.add(plant.exposition)
        }
    });
    exposition.forEach(exp=>{
        let option=document.createElement("option")
        option.value=exp
        option.textContent=exp
        select.append(option)
    })
}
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
