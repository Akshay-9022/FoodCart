/*=========================================
FOODIFY - WISHLIST.JS
=========================================*/

let wishlist =
JSON.parse(localStorage.getItem("wishlist")) || [];

const container =
document.getElementById("wishlistContainer");

/*=========================
LOAD WISHLIST
=========================*/

function loadWishlist(){

if(!container) return;

container.innerHTML="";

if(wishlist.length===0){

container.innerHTML=`

<div class="empty-orders">

<img src="images/empty-wishlist.png">

<h2>Your Wishlist is Empty ❤️</h2>

<p>

Save your favourite food here.

</p>

<a href="menu.html" class="checkout-btn">

Explore Menu

</a>

</div>

`;

updateCounter();

return;

}

wishlist.forEach((item,index)=>{

container.innerHTML+=`

<div class="wishlist-card">

<div class="wishlist-image">

<img src="${item.image}">

</div>

<div class="wishlist-info">

<h2>${item.name}</h2>

<p>${item.restaurant || "Foodify"}</p>

<h3>₹${item.price}</h3>

<div class="wishlist-buttons">

<button
class="checkout-btn"
onclick="moveToCart(${index})">

<i class="fa-solid fa-cart-shopping"></i>

Move To Cart

</button>

<button
class="secondary-btn"
onclick="removeWishlist(${index})">

<i class="fa-solid fa-trash"></i>

Remove

</button>

</div>

</div>

</div>

`;

});

updateCounter();

}

loadWishlist();

/*=========================
MOVE TO CART
=========================*/

function moveToCart(index){

let cart =
JSON.parse(localStorage.getItem("cart")) || [];

const item = wishlist[index];

const exist =
cart.find(food=>food.name===item.name);

if(exist){

exist.qty += 1;

}else{

cart.push({

...item,

qty:1

});

}

localStorage.setItem(

"cart",

JSON.stringify(cart)

);

wishlist.splice(index,1);

localStorage.setItem(

"wishlist",

JSON.stringify(wishlist)

);

toast("Added To Cart 🛒");

loadWishlist();

}

/*=========================
REMOVE
=========================*/

function removeWishlist(index){

toast("Removed From Wishlist ❤️");

wishlist.splice(index,1);

localStorage.setItem(

"wishlist",

JSON.stringify(wishlist)

);

loadWishlist();

}
/*=========================
SEARCH
=========================*/

const search =
document.getElementById("searchWishlist");

if(search){

search.addEventListener("keyup",function(){

const value =
this.value.toLowerCase();

const cards =
document.querySelectorAll(".wishlist-card");

cards.forEach(card=>{

const text =
card.innerText.toLowerCase();

card.style.display =
text.includes(value)

? "flex"

: "none";

});

});

}

/*=========================
COUNTERS
=========================*/

function updateCounter(){

const wish =
document.getElementById("wishCount");

const cart =
document.getElementById("cartCount");

if(wish){

wish.innerHTML = wishlist.length;

}

if(cart){

const allCart =
JSON.parse(localStorage.getItem("cart")) || [];

cart.innerHTML = allCart.length;

}

}

/*=========================
TOAST
=========================*/

function toast(message){

const div=document.createElement("div");

div.className="toast";

div.innerHTML=message;

document.body.appendChild(div);

setTimeout(()=>{

div.classList.add("show");

},100);

setTimeout(()=>{

div.classList.remove("show");

setTimeout(()=>{

div.remove();

},300);

},2200);

}

console.log("Wishlist JS Loaded Successfully");