/*========================================

FOODIFY
app.js

========================================*/


// ==============================
// MOBILE MENU
// ==============================

const menuBtn = document.querySelector(".menu-btn");
const mobileMenu = document.querySelector(".mobile-menu");
const overlay = document.querySelector(".mobile-overlay");

if(menuBtn){

menuBtn.addEventListener("click",()=>{

mobileMenu.classList.add("active");
overlay.classList.add("active");

});

}

if(overlay){

overlay.addEventListener("click",()=>{

mobileMenu.classList.remove("active");
overlay.classList.remove("active");

});

}



// ==============================
// STICKY NAVBAR
// ==============================

const header=document.querySelector("header");

window.addEventListener("scroll",()=>{

if(window.scrollY>20){

header.style.boxShadow="0 10px 30px rgba(0,0,0,.08)";
header.style.background="#ffffffee";
header.style.backdropFilter="blur(12px)";

}

else{

header.style.boxShadow="none";
header.style.background="#fff";

}

});



// ==============================
// SEARCH
// ==============================

const searchInput=document.querySelector("#searchInput");

if(searchInput){

searchInput.addEventListener("keyup",()=>{

const value=searchInput.value.toLowerCase();

const cards=document.querySelectorAll(".restaurant-card");

cards.forEach(card=>{

const text=card.innerText.toLowerCase();

card.style.display=text.includes(value)
?"block":"none";

});

});

}



// ==============================
// CATEGORY ACTIVE
// ==============================

const category=document.querySelectorAll(".category-card");

category.forEach(item=>{

item.addEventListener("click",()=>{

category.forEach(c=>{

c.classList.remove("active");

});

item.classList.add("active");

});

});



// ==============================
// SCROLL ANIMATION
// ==============================

const observer=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

});

document.querySelectorAll(".animate").forEach(el=>{

observer.observe(el);

});



// ==============================
// FLOATING CART
// ==============================

const floatingCart=document.querySelector(".floating-cart");

if(floatingCart){

floatingCart.addEventListener("click",()=>{

window.location="cart.html";

});

}



// ==============================
// COUNTERS
// ==============================

function updateCounters(){

const cart=JSON.parse(localStorage.getItem("cart"))||[];

const wishlist=JSON.parse(localStorage.getItem("wishlist"))||[];

const cartCount=document.querySelector("#cartCount");

const wishCount=document.querySelector("#wishCount");

if(cartCount){

cartCount.innerHTML=cart.length;

}

if(wishCount){

wishCount.innerHTML=wishlist.length;

}

}

updateCounters();



// ==============================
// DARK MODE
// ==============================

const darkBtn=document.querySelector("#darkMode");

if(darkBtn){

darkBtn.onclick=()=>{

document.body.classList.toggle("dark");

localStorage.setItem(

"theme",

document.body.classList.contains("dark")

?"dark"

:"light"

);

};

}

if(localStorage.getItem("theme")=="dark"){

document.body.classList.add("dark");

}



// ==============================
// BACK TO TOP
// ==============================

const topBtn=document.createElement("div");

topBtn.className="topBtn";

topBtn.innerHTML='<i class="fa-solid fa-arrow-up"></i>';

document.body.appendChild(topBtn);

window.addEventListener("scroll",()=>{

if(window.scrollY>400){

topBtn.classList.add("show");

}

else{

topBtn.classList.remove("show");

}

});

topBtn.onclick=()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

};



// ==============================
// PRELOADER
// ==============================

window.addEventListener("load",()=>{

const loader=document.querySelector(".loader");

if(loader){

loader.classList.add("hide");

setTimeout(()=>{

loader.remove();

},500);

}

});



// ==============================
// TOAST
// ==============================

function toast(message){

const toast=document.createElement("div");

toast.className="toast";

toast.innerHTML=message;

document.body.appendChild(toast);

setTimeout(()=>{

toast.classList.add("show");

},100);

setTimeout(()=>{

toast.classList.remove("show");

setTimeout(()=>{

toast.remove();

},400);

},2500);

}



// ==============================
// SAMPLE
// ==============================

// toast("Welcome to Foodify");

console.log("CraveCart Loaded Successfully");