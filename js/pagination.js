import {AfficherCard} from "./ui.js"


export function pagination(array,nbrPage,nbrItem)
{ 
    let startIndex=(nbrPage-1)*nbrItem
    let endIndex=nbrPage*nbrItem
    let totalPages=Math.floor(array.length/nbrItem)
    console.log(totalPages)
    let newArray=array.slice(startIndex,endIndex)
    AfficherCard(newArray)

    //creer les buttons
    // <button class="">1</button>
    let paginationGrid=document.querySelector(".pagination")
    //vider le grid 
    paginationGrid.textContent=""
    //remplir le grid de pagination
    let buttonPreview=document.createElement("button")
    buttonPreview.disabled=nbrPage<1;
    buttonPreview.textContent="<"
    
    paginationGrid.append(buttonPreview)

    let buttonNext=document.createElement("button")
    buttonNext.textContent=">"
    let pages=Array.from({length:totalPages},(_,i)=>i+1)
    pages.forEach(page => {
        let button=document.createElement("button")
        button.textContent=page
        button.dataset.nombre=page
        button.classList.add("page","number")
        paginationGrid.append(button)
    });
    paginationGrid.append(buttonNext)

    //styler le button selection 
    document.querySelectorAll(".page").forEach(btn=>{
        if(btn.dataset.nombre==nbrPage)
        {
             btn.style.backgroundColor="green"
             btn.style.color="white"
        }
    })

    buttonPreview.addEventListener("click",()=>{
        if(nbrPage>1)
        {
            nbrPage--
            pagination(array,nbrPage,nbrItem)
        }
    })
       buttonNext.addEventListener("click",()=>{
        if(nbrPage<totalPages)
        {
            nbrPage+++
            pagination(array,nbrPage,nbrItem)
        }
    })
   
    
}