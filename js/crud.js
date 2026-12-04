

import { sauvegarder } from "./api.js"
import {AfficherCard} from "./ui.js"
import {validation} from "./validation.js"
import { pagination } from "./pagination.js"
export function Ajouter(form,plants)
{
    let formData= new FormData(form)
    let lastId=Number(JSON.parse(localStorage.getItem("lastId")))
    let plant={
        id:"plt-"+(lastId+1) ,
        name: formData.get("nom").trim(),
        scientificName:formData.get("scientificName").trim(),
        category: formData.get("categorie").trim(),
        exposition: formData.get("exposition").trim(),
        watering: formData.get("watering").trim(),
        quantity: Number(formData.get("quantite").trim()),
        price:Number(formData.get("prix").trim()),
        image:formData.get("image").trim()
    
    }
    let error=validation(plant)
    afficherError(error)
    
    if(Object.keys(error).length>0) return
    let messageError=document.querySelector(".MessageValidation")
    let result=plants.some(plt=>
        Object.keys(plant).filter(key=>key!== "id").every(key=> plant[key] === plt[key]) )
        if(result)
        { 
             messageError.textContent="Cette plante deja Trouver"
             messageError.classList.remove("valid")
             messageError.classList.add("error")
             setTimeout(function(){
                 messageError.classList.add("hidden")
             },3000)
            return
        } 
        else
        {
              lastId++
              localStorage.setItem("lastId",JSON.stringify(lastId))
              plants.push(plant)
              sauvegarder(plants)
              AfficherCard(plants)
              ActualiserStatistiques(plants)
              pagination(plants,1,8)
              messageError.textContent="plante bien Ajouter"
              messageError.classList.remove("error")
              messageError.classList.add("valid")
              setTimeout(function(){
                 messageError.classList.add("hidden")
             },3000)
              form.reset()
              
        }
      
   

}
function afficherError(error)
{
    
    let name=document.querySelector(".nomError")
    let scientificName=document.querySelector(".scientificNameError")
    let category=document.querySelector(".categorieError")
    let exposition=document.querySelector(".expositionError")
    let watering=document.querySelector(".wateringError")
    let quantity=document.querySelector(".quantiteError")
    let price=document.querySelector(".prixError")
    let image=document.querySelector(".imageError")
    name.textContent=error.name
    scientificName.textContent=error.scientificName
    category.textContent=error.category
    exposition.textContent=error.exposition
    watering.textContent=error.watering
    quantity.textContent=error.quantity
    image.textContent=error.image
    price.textContent=error.price
    

}
function afficherErrorEdit(error)
{
    
    let name=document.querySelector(".nomErrorModifier")
    let scientificName=document.querySelector(".scientificNameErrorModifier")
    let category=document.querySelector(".categorieErrorModifier")
    let exposition=document.querySelector(".expositionErrorModifier")
    let watering=document.querySelector(".wateringErrorModifier")
    let quantity=document.querySelector(".quantiteErrorModifier")
    let price=document.querySelector(".prixErrorModifier")
    let image=document.querySelector(".imageErrorModifier")
    name.textContent=error.name
    scientificName.textContent=error.scientificName
    category.textContent=error.category
    exposition.textContent=error.exposition
    watering.textContent=error.watering
    quantity.textContent=error.quantity
    image.textContent=error.image
    price.textContent=error.price
    

}
//dash board
export function ActualiserStatistiques(plants)
{
    let CategoryAjouter=document.getElementById("categorie");
    let ExpositionAjouter=document.getElementById("exposition")
    let CategoryModifier=document.getElementById("categorieModifier")
    let ExpositionModifier=document.getElementById("expositionModifier")
    let categoriTri=document.getElementById("catégorieFlt")
    CategoryAjouter.replaceChildren()
    ExpositionAjouter.replaceChildren()
    ExpositionModifier.replaceChildren()
    ExpositionModifier.replaceChildren()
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
        CategoryAjouter.append(option)
    })
    
     categorie.forEach(cat=>{
        let option=document.createElement("option")
        option.value=cat
        option.textContent=cat
        CategoryModifier.append(option)
    })
     categorie.forEach(cat=>{
        let option=document.createElement("option")
        option.value=cat
        option.textContent=cat
        categoriTri.append(option)
    })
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
        ExpositionAjouter.append(option)
    })
    exposition.forEach(exp=>{
        let option=document.createElement("option")
        option.value=exp
        option.textContent=exp
        ExpositionModifier.append(option)
    })


    //DashBoard
    let refTotal=document.querySelector(".totalRef")
    let Quantite=document.querySelector(".quantite")
    let valeur=document.querySelector(".valeurFn")
    refTotal.textContent=plants.length
    Quantite.textContent=plants.reduce((total,plant)=>{
        return total+=Number(plant.quantity)
    },0).toLocaleString("fr-FR")
    valeur.textContent=plants.reduce((total,plant)=>{
        return total+=(plant.quantity*plant.price)
    },0).toLocaleString("fr-FR")+"DH"
}



//supprimer un carte 
export function SupprimerPlante(plants)
{
    let grid = document.querySelector(".gridPlants");
    grid.addEventListener("click",(e)=>{
        let btn=e.target.closest(".Remove")
       
        if(!btn)return
        confirm("vous voulez supprimmer la plante");
        if(confirm)
        {
            
            let index=plants.findIndex(plante=>plante.id===btn.dataset.id)
            plants.splice(index,1)
            sauvegarder(plants)
            AfficherCard(plants)
            ActualiserStatistiques(plants)
            pagination(plants,1,8)
        }
    })
}
// modification
export function ModifierPlante(form,id,plants)
{
      console.log("function Called")
      console.log(id)
      let formData= new FormData(form)
      let message=document.querySelector(".MessageValidationModifier")
          let plant={
            id:id ,
            name: formData.get("nomModifier").trim(),
            scientificName:formData.get("scientificNameModifier").trim(),
            category: formData.get("categorieModifier").trim(),
            exposition: formData.get("expositionModifier").trim(),
            watering: formData.get("wateringModifier").trim(),
            quantity: Number(formData.get("quantiteModifier").trim()),
            price:Number(formData.get("prixModifier").trim()),
            image:formData.get("imageModifier").trim()
    
           }
           console.log(plant)
           let error=validation(plant)
           afficherErrorEdit(error)
           console.log(Object.keys(error).length)
           if(Object.keys(error).length>0) return
            let index=plants.findIndex(plante=>plante.id==id)
            plants[index]=plant
            sauvegarder(plants)
            AfficherCard(plants)
            ActualiserStatistiques(plants)
            message.textContent="plante bien Modifier"
            message.classList.add("valid")
            message.classList.remove("hidden")
            setTimeout(function(){
                message.classList.add("hidden")
            },3000)

          
         
   
   
}