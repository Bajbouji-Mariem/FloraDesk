
import { chercherMeteo,FetchData, sauvegarder } from "./api.js";
import { pagination } from "./pagination.js";
import { Ajouter,SupprimerPlante,ActualiserStatistiques,ModifierPlante } from "./crud.js"
import { RechercherFilter } from "./Recherche.js";

// meteo par ville

    const pay=document.getElementById("pay");
    const temp=document.getElementById("temp")
    const vent=document.getElementById("vent")
    const date=document.getElementById("date")
    const test=localStorage.getItem("LastVille")
    const messageConseil=document.querySelector(".messageConseil")
  
    
    
    let LastVille={}
    if(test===null)
    {
        
        let result=await chercherMeteo("safi")
        
        localStorage.setItem("LastVille",JSON.stringify(result))
        LastVille=JSON.parse(localStorage.getItem("LastVille"))
        pay.textContent=LastVille.ville
        temp.textContent=LastVille.temperature
        vent.textContent=LastVille.vent
        date.textContent=new Date().toISOString().split("T")[0]
        Précipitations.textContent=LastVille.precipitation
        messageConseil.textContent=Watering(result)
        

    }
    else
    {
        LastVille=JSON.parse(localStorage.getItem("LastVille"))
        pay.textContent=LastVille.ville
        temp.textContent=LastVille.temperature
        vent.textContent=LastVille.vent
        date.textContent=new Date().toISOString().split("T")[0]
        Précipitations.textContent=LastVille.precipitation

        messageConseil.textContent=Watering(LastVille)
        
    }
   
   
function Watering(data)
{
    let conseil=""
        if ( data.precipitation > 0) {
           conseil = "Risque de pluie : réduire l'arrosage extérieur.";
        }
        else if (data.temperature >= 35) {
            conseil = "Forte chaleur : surveiller l'hydratation.";
        }
        else if (data.temperature <= 5) {
            conseil = "Température basse : protéger les plantes du froid.";
        }
        else if (data.vent >= 30) {
            conseil = "Vent fort : protéger les plantes fragiles.";
        }
        else {
            conseil = "Conditions favorables : continuer l'entretien habituel.";
        }
   return conseil
}   

   
        
const btnSearchVille=document.getElementById("btnSearch")
btnSearchVille.addEventListener("click",async ()=>{
   
        let ville=document.getElementById("paysSearch").value.toLowerCase().trim(); 

         let message=document.querySelector(".messageMeteo") 
        
       
        if(ville==="")
        {
            message.textContent="«Entrer une ville»"
            message.classList.add("error")
        }
        else
        {
          

           let result= await chercherMeteo(ville)
             console.log(result)
            let Précipitations=document.getElementById("Précipitations")
            if(result && result!=="")
            {
                localStorage.setItem("LastVille",JSON.stringify(result) || [])
                pay.textContent=result.ville
                temp.textContent=result.temperature
                vent.textContent=result.vent
                Précipitations.textContent=result.precipitation
                message.textContent=""
                messageConseil.textContent=Watering(result)
            }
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
pagination(plants,1,8)

// Ajouter une plante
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

//modification
let editId;
let grid = document.querySelector(".gridPlants");
    grid.addEventListener("click",(e)=>{
        let btn=e.target.closest(".Edit")
        
        if(!btn)return
          let modal=document.querySelector(".modal")
          let modalEdit=document.querySelector(".modalModifier")
          let modalAjouter=document.querySelector(".ModalAjouter")
          modalAjouter.classList.add('hidden')
          modal.classList.remove('hidden')
          modalEdit.classList.remove('hidden')
          let id=btn.dataset.id
          editId=id
          let plant = plants.find((p) => p.id == id);
            // afficher les infos dans la formule modifier 
            document.getElementById("nomModifier").value=plant.name
            document.getElementById("scientificNameModifier").value=plant.scientificName
            document.getElementById("categorieModifier").value=plant.category
            document.getElementById("expositionModifier").value=plant.exposition
            document.getElementById("wateringModifier").value=plant.watering
            document.getElementById("quantiteModifier").value=plant.quantity
            document.getElementById("prixModifier").value=plant.price
            document.getElementById("imageModifier").value=plant.image
           
        })

 // modifier une plante 
    let formModifier =document.querySelector('.FormModifier')
    formModifier.addEventListener("submit",(e)=>{
    e.preventDefault()
    ModifierPlante(formModifier,editId,plants)
    
    })
        