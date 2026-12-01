

import { sauvegarder } from "./api.js"
import {AfficherCard} from "./ui.js"
import {validation} from "./validation.js"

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
        quantity: formData.get("quantite").trim(),
        price:formData.get("prix").trim(),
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
              console.log("plant Ajouter :",plant)
              lastId++
              localStorage.setItem("lastId",JSON.stringify(lastId))
              plants.push(plant)
              sauvegarder(plants)
              AfficherCard(plants)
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