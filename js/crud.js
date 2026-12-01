
import {validation} from "./validation.js"

export function Ajouter(form,plants)
{
    let formData= new FormData(form)
    let plant={
        id: plants.length+1,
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