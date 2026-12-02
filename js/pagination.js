import {AfficherCard} from "./ui.js"


export function pagination(array,nbrPage,nbrItem)
{ 
    // console.trace("Pagination called!");
    let startIndex=(nbrPage-1)*nbrItem
    let endIndex=nbrPage*nbrItem
    let totalPages=Math.ceil(array.length/nbrItem)
    // console.log(totalPages)
    let newArray=array.slice(startIndex,endIndex)
    AfficherCard(newArray)

    //creer les buttons
    let paginationGrid=document.querySelector(".pagination")
    //vider le grid 
    paginationGrid.textContent=""
    //remplir le grid de pagination
    let buttonPreview=document.createElement("button")
    buttonPreview.disabled= nbrPage===1;
    buttonPreview.textContent="<"
    
    paginationGrid.append(buttonPreview)

    let buttonNext=document.createElement("button")
    buttonNext.textContent=">"
    buttonNext.disabled= nbrPage===totalPages;
    let pages=Array.from({length:totalPages},(_,i)=>i+1)
    let pagesPerGroup = 6;
    let currentGroup = Math.floor((nbrPage - 1) / pagesPerGroup);
    pages.forEach(page => {
    let button = document.createElement("button");
    button.textContent = page;
    button.dataset.nombre = page;
    button.style.cursor = "pointer";
    button.classList.add("page", "number");

    if (
        page <= currentGroup * pagesPerGroup ||
        page > (currentGroup + 1) * pagesPerGroup
    ) {
        button.classList.add("hidden");
    }

    paginationGrid.append(button);
    });
    paginationGrid.append(buttonNext)

    //styler le button selection 
    let buttons=document.querySelectorAll(".page")
    buttons.forEach(btn=>{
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
    paginationGrid.addEventListener("click",(e)=>{
        let button = e.target.closest(".number")
        if(!button) return
        let nbr=button.dataset.nombre
        pagination(array,nbr,nbrItem)
    })
    
   
    
}