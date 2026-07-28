/*=========================================
CRAVECART - MENU.JS (FINAL)
=========================================*/

const foodCards = document.querySelectorAll(".food-card");
const searchInput = document.getElementById("searchFood");
const filterButtons = document.querySelectorAll(".filter");

let cart = JSON.parse(localStorage.getItem("cart")) || [];
let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

/*==============================
COUNTERS
==============================*/

function updateCounters() {

    const cartCount = document.getElementById("cartCount");
    const wishCount = document.getElementById("wishCount");

    if(cartCount) cartCount.textContent = cart.length;

    if(wishCount) wishCount.textContent = wishlist.length;

}

updateCounters();

/*==============================
SEARCH
==============================*/

if(searchInput){

searchInput.addEventListener("input",()=>{

const value = searchInput.value.toLowerCase();

foodCards.forEach(card=>{

const text = card.innerText.toLowerCase();

card.style.display =

text.includes(value)

?

"block"

:

"none";

});

});

}

/*==============================
CATEGORY FILTER
==============================*/

filterButtons.forEach(btn=>{

btn.addEventListener("click",()=>{

filterButtons.forEach(x=>x.classList.remove("active"));

btn.classList.add("active");

const category = btn.dataset.category;

foodCards.forEach(card=>{

if(category==="all"){

card.style.display="block";

return;

}

card.style.display=

card.dataset.category===category

?

"block"

:

"none";

});

});

});

/*==============================
ADD TO CART
==============================*/

document.querySelectorAll(".add-cart").forEach((button,index)=>{

button.addEventListener("click",()=>{

const card = foodCards[index];

const name = card.querySelector("h3").textContent;

const restaurant = card.querySelector("p").textContent;

const image = card.querySelector("img").getAttribute("src");

const price = parseInt(

card.querySelector("h2").textContent.replace("₹","")

);

const existing = cart.find(item=>item.name===name);

if(existing){

existing.qty++;

toast("Quantity Updated ✅");

}

else{

cart.push({

id:Date.now(),

name,

restaurant,

image,

price,

qty:1

});

toast(name+" Added To Cart 🛒");

}

localStorage.setItem("cart",JSON.stringify(cart));

updateCounters();

});

});

/*==============================
WISHLIST
==============================*/
/*==============================
WISHLIST
==============================*/

const wishlistBtns = document.querySelectorAll(".wishlist-btn");

wishlistBtns.forEach((btn)=>{

    btn.addEventListener("click",function(e){

        e.stopPropagation();

        const card = this.closest(".food-card");

        const heart = this.querySelector("i");

        const item = {

            id: Date.now(),

            name: card.querySelector("h3").innerText,

            restaurant: card.querySelector("p").innerText,

            price: Number(
                card.querySelector("h2").innerText.replace("₹","")
            ),

            image: card.querySelector("img").getAttribute("src"),

            qty: 1

        };

        let wishlist =
        JSON.parse(localStorage.getItem("wishlist")) || [];

        const already =
        wishlist.find(food => food.name === item.name);

        if(already){

            toast("Already In Wishlist ❤️");

            return;

        }

        wishlist.push(item);

        localStorage.setItem(
            "wishlist",
            JSON.stringify(wishlist)
        );

        heart.classList.remove("fa-regular");
        heart.classList.add("fa-solid");
        heart.style.color = "#ff3b5c";

        updateCounters();

        toast("Added To Wishlist ❤️");

    });

});

/*==============================
TOAST
==============================*/

function toast(message){

    const oldToast = document.querySelector(".toast");

    if(oldToast){
        oldToast.remove();
    }

    const toast = document.createElement("div");

    toast.className = "toast";

    toast.innerHTML = `
        <i class="fa-solid fa-circle-check"></i>
        <span>${message}</span>
    `;

    document.body.appendChild(toast);

    setTimeout(()=>{
        toast.classList.add("show");
    },50);

    setTimeout(()=>{
        toast.classList.remove("show");

        setTimeout(()=>{
            toast.remove();
        },300);

    },3000);

}