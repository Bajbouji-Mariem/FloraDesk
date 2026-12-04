export async function FetchData()
{
    let plants=JSON.parse(localStorage.getItem("plants"))
    if(plants!==null)
    {
        return plants
    }
    else
    {
         try{
          
        const response= await fetch("./data/plants.json")
            if(!response.ok) throw new Error(`HTTP ${response.status}`)
              const data= await  response.json() 
              return data.plants
    }
    catch(error)
    {
        console.log(error.message)
    }
    finally
    {
        console.log("fetch terminer")
    }

    }
    
   
}
export function sauvegarder(plants)
{
  localStorage.setItem("plants",JSON.stringify(plants))
}


export async function  chercherMeteo(pay)
{
    let message=document.querySelector(".messageMeteo")
    
     
    try
    {
      
    const response= await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(pay)}&count=1&language=fr&format=json&CountryCode=MA`)
    const data= await response.json()
    message.classList.remove('error')
    message.textContent="Rachercher..." 
    if(!data.results || data.results.length==0  ) throw new Error(`ville Introvable`)
    const ville=data.results[0]   
    const cordonnes=await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${ville.latitude}&longitude=${ville.longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,precipitation&hourly=temperature_2m,precipitation_probability&timezone=auto`) 
    
    const donnes=await cordonnes.json();
    console.log(donnes.current)
    return {ville:ville.name,temperature:donnes.current.temperature_2m,precipitation:donnes.current.precipitation, vent:donnes.current.wind_speed_10m}
    }
    catch(error)
    {
       message.classList.add('error')
       message.textContent=`« ${error.message} »`
        
    }
}