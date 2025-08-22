const header = document.querySelector(".header")
const burger = document.querySelector(".burger-menu")
const burgerIcon  = document.querySelector(".burger-menu__icon")

burger.addEventListener("click", function () {
    header.classList.toggle("header--mobile");
    if (header.classList.contains("header--mobile")) {
        burgerIcon.src = "images/close.svg"
    }else{
        burgerIcon.src = "images/burger.svg"
    }
    
})

