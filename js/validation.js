

export function validation(plant)
{
     const error={}
     let regexName= /^[A-Za-zÀ-ÖØ-öø-ÿ][A-Za-zÀ-ÖØ-öø-ÿ' -]{1,39}$/
     if(!plant.name)
     {
        error.name="« remplir le nom »"
     }
     else if(!regexName.test(plant.name))
     {
          error.name="« le nom est Invalid»"
     }
     if(!plant.scientificName)
     {
         error.scientificName="« remplir le scientificName »"
     } 
     if(!plant.category)
     {
         error.category="« choisez la categorie »"
     }   
       if(!plant.exposition)
     {
         error.exposition="« choisez l'exposition »"
     }   
     if(!plant.watering)
     {
         error.watering="« choisez l'arrosage »"
     }  
     let regexQuantity=/^\d+$/
     if(!regexQuantity.test(plant.quantity) || plant.quantity===0)
     {
        error.quantity="« Enter la quantite »"
     }
     let regexPrice=/^\d+([.,]\d{1,2})?$/;
     if(!regexPrice.test(plant.price) )
     {
        error.price="« Enter le prix »"
     }
     let regexImage=/^https?:\/\/\S+\.(jpe?g|png|webp|gif|svg)$/i
      if(!regexImage.test(plant.image))
     {
         error.image="« Enter un lien pour l'image »"
     } 
     return error;
}