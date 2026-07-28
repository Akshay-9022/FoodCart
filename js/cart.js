/*=========================================
FOODIFY - CART.JS
PART 1
=========================================*/

let cart = JSON.parse(localStorage.getItem("cart")) || [];
let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

let discount = 0;
let delivery = 49;
const GST = 0.05;

/*==============================
ELEMENTS
==============================*/

const cartContainer = document.getElementById("cartContainer");

const subtotalEl = document.getElementById("subtotal");
const gstEl = document.getElementById("gst");
const deliveryEl = document.getElementById("delivery");
const discountEl = document.getElementById("discount");
const grandTotalEl = document.getElementById("grandTotal");

const cartCount = document.getElementById("cartCount");
const wishCount = document.getElementById("wishCount");

/*==============================
COUNTERS
==============================*/

function updateCounters(){

if(cartCount){

cartCount.innerHTML = cart.length;

}

if(wishCount){

wishCount.innerHTML = wishlist.length;

}

}

/*==============================
SAVE CART
==============================*/

function saveCart(){

localStorage.setItem(

"cart",

JSON.stringify(cart)

);

updateCounters();

}

/*==============================
TOTAL
==============================*/

function updateSummary(){

let subtotal = 0;

cart.forEach(item=>{

subtotal += item.price * item.qty;

});

let gst = Math.round(subtotal * GST);

let total = subtotal + gst + delivery - discount;

if(total < 0){

total = 0;

}

subtotalEl.innerHTML = "₹"+subtotal;

gstEl.innerHTML = "₹"+gst;

deliveryEl.innerHTML = "₹"+delivery;

discountEl.innerHTML = "-₹"+discount;

grandTotalEl.innerHTML = "₹"+total;

}

/*==============================
RENDER CART
==============================*/

function renderCart(){

if(!cartContainer) return;

cartContainer.innerHTML="";

if(cart.length===0){

cartContainer.innerHTML=`

<div class="empty-cart">

<h2>Your Cart is Empty</h2>

<p>

Looks like you haven't added any food yet.

</p>

<a href="menu.html"

class="checkout-btn">

Browse Menu

</a>

</div>

`;

updateSummary();

updateCounters();

return;

}

cart.forEach((item,index)=>{

cartContainer.innerHTML += `

<div class="cart-item">

<img src="${item.image}" alt="${item.name}">

<div class="cart-details">

<h3>${item.name}</h3>

<p>${item.restaurant}</p>

<h4>₹${item.price}</h4>

<div class="qty">

<button onclick="decreaseQty(${index})">

-

</button>

<span>${item.qty}</span>

<button onclick="increaseQty(${index})">

+

</button>

</div>

</div>

<div class="cart-actions">

<i class="fa-regular fa-heart"

onclick="moveWishlist(${index})"></i>

<i class="fa-solid fa-trash"

onclick="removeItem(${index})"></i>

</div>

</div>

`;

});

updateSummary();

updateCounters();

}
/*=========================================
FOODIFY - CART.JS
PART 2
=========================================*/

/*==============================
QUANTITY
==============================*/

function increaseQty(index){

cart[index].qty++;

saveCart();

renderCart();

toast("Quantity Updated");

}

function decreaseQty(index){

cart[index].qty--;

if(cart[index].qty<=0){

cart.splice(index,1);

}

saveCart();

renderCart();

toast("Cart Updated");

}

/*==============================
REMOVE ITEM
==============================*/

function removeItem(index){

toast(cart[index].name+" Removed");

cart.splice(index,1);

saveCart();

renderCart();

}

/*==============================
MOVE TO WISHLIST
==============================*/

function moveWishlist(index){

const item = cart[index];

const already = wishlist.find(

x => x.name === item.name

);

if(!already){

wishlist.push(item);

localStorage.setItem(

"wishlist",

JSON.stringify(wishlist)

);

}

cart.splice(index,1);

saveCart();

renderCart();

toast("Moved To Wishlist ❤️");

}

/*==============================
COUPON
==============================*/

const applyCoupon =

document.getElementById("applyCoupon");

if(applyCoupon){

applyCoupon.addEventListener("click",()=>{

const code =

document.getElementById("couponCode")

.value

.trim()

.toUpperCase();

discount=0;

delivery=49;

if(code==="WELCOME50"){

discount=50;

toast("WELCOME50 Applied 🎉");

}

else if(code==="FOOD100"){

discount=100;

toast("FOOD100 Applied 🎉");

}

else if(code==="FREEDEL"){

delivery=0;

toast("Free Delivery Applied 🚚");

}

else{

toast("Invalid Coupon ❌");

}

updateSummary();

});

}

/*==============================
CHECKOUT
==============================*/

const checkoutBtn =

document.getElementById("checkoutBtn");

if(checkoutBtn){

checkoutBtn.addEventListener("click",(e)=>{

e.preventDefault();

if(cart.length===0){

toast("Your Cart is Empty");

return;

}

window.location.href="checkout.html";

});

}

/*==============================
TOAST
==============================*/

function toast(message){

const old=document.querySelector(".toast");

if(old){

old.remove();

}

const toast=document.createElement("div");

toast.className="toast";

toast.innerHTML=`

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

},2500);

}

/*==============================
START
==============================*/

updateCounters();

renderCart();