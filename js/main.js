
import { chercherMeteo,FetchData } from "./api.js";
import {AfficherCard} from "./ui.js"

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
console.log(plants)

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
AfficherCard(plants)