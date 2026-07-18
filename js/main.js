const hamburger = document.querySelector(".hamburger");
const nav = document.querySelector(".nav__mobile");
// const introContainer = document.querySelector("create-link")

// introContainer.addEventListener("click",function(evt){
//     evt.preventDefault();
//    introContainer.classList.toggle("create-link")

// })
    

hamburger.addEventListener("click",function(evt){
    evt.preventDefault();
    hamburger.classList.toggle("hamburger--closed");
    nav.classList.toggle("nav__mobile--active")
})