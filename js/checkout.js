/*=========================================
FOODIFY
CHECKOUT.JS
PART 1
=========================================*/

let cart = JSON.parse(localStorage.getItem("cart")) || [];
let orders = JSON.parse(localStorage.getItem("orders")) || [];

let subtotal = 0;
let gst = 0;
let delivery = 49;
let discount = 0;
let grandTotal = 0;

/*==============================
LOAD ITEMS
==============================*/

function loadCheckout(){

const container =
document.getElementById("checkoutItems");

container.innerHTML = "";

subtotal = 0;

if(cart.length===0){

container.innerHTML=`

<div class="empty-checkout">

<h3>Your Cart Is Empty 🛒</h3>

<p>Please add food first.</p>

</div>

`;

document.getElementById("subtotal").innerHTML="₹0";
document.getElementById("gst").innerHTML="₹0";
document.getElementById("discount").innerHTML="-₹0";
document.getElementById("delivery").innerHTML="₹0";
document.getElementById("grandTotal").innerHTML="₹0";

return;

}

cart.forEach(item=>{

subtotal += item.price * item.qty;

container.innerHTML += `

<div class="checkout-item">

<img src="${item.image}">

<div class="checkout-item-info">

<h4>${item.name}</h4>

<p>

${item.qty} × ₹${item.price}

</p>

</div>

<div class="checkout-item-price">

₹${item.price*item.qty}

</div>

</div>

`;

});

calculateTotal();

}

/*==============================
TOTAL
==============================*/

function calculateTotal(){

gst = Math.round(subtotal * 0.05);

if(subtotal===0){

delivery=0;

}

grandTotal =
subtotal + gst + delivery - discount;

document.getElementById("subtotal").innerHTML=
"₹"+subtotal;

document.getElementById("gst").innerHTML=
"₹"+gst;

document.getElementById("delivery").innerHTML=
"₹"+delivery;

document.getElementById("discount").innerHTML=
"-₹"+discount;

document.getElementById("grandTotal").innerHTML=
"₹"+grandTotal;

}

loadCheckout();
/*=========================================
FOODIFY
CHECKOUT.JS
PART 2
=========================================*/

/*==============================
COUPON
==============================*/

const applyBtn =
document.getElementById("applyCoupon");

if(applyBtn){

applyBtn.addEventListener("click",()=>{

const code =
document
.getElementById("couponCode")
.value
.trim()
.toUpperCase();

if(subtotal===0){

toast("Cart is Empty 🛒");

return;

}

switch(code){

case "FOOD50":

discount=50;

toast("₹50 Discount Applied 🎉");

break;

case "WELCOME":

discount=100;

toast("Welcome Offer Applied 🎁");

break;

case "SAVE100":

discount=100;

toast("₹100 Discount Applied 💸");

break;

case "FREEDEL":

delivery=0;

toast("Free Delivery Applied 🚚");

break;

default:

discount=0;

delivery=49;

toast("Invalid Coupon ❌");

}

calculateTotal();

});

}

/*==============================
TOAST
==============================*/

function toast(message){

const oldToast=
document.querySelector(".toast");

if(oldToast){

oldToast.remove();

}

const toast=
document.createElement("div");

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

},3000);

}
/*=========================================
FOODIFY
CHECKOUT.JS
PART 3
=========================================*/

/*==============================
PLACE ORDER
==============================*/

const placeOrderBtn =
document.getElementById("placeOrder");

if(placeOrderBtn){

placeOrderBtn.addEventListener("click",placeOrder);

}

function placeOrder(){

if(cart.length===0){

toast("Your Cart Is Empty 🛒");

return;

}

const name =
document.getElementById("name").value.trim();

const mobile =
document.getElementById("mobile").value.trim();

const address =
document.getElementById("address").value.trim();

const city =
document.getElementById("city").value.trim();

const pincode =
document.getElementById("pincode").value.trim();

const state =
document.getElementById("state").value;

const note =
document.getElementById("orderNote").value.trim();

const payment =
document.querySelector(
'input[name="payment"]:checked'
);

if(name===""){

toast("Enter Full Name");

return;

}

if(mobile.length!==10){

toast("Enter Valid Mobile Number");

return;

}

if(address===""){

toast("Enter Address");

return;

}

if(city===""){

toast("Enter City");

return;

}

if(pincode.length!==6){

toast("Enter Valid Pincode");

return;

}

if(state==="Select State"){

toast("Select State");

return;

}

/*==============================
CREATE ORDER
==============================*/

const order={

id:"FD"+Date.now(),

date:new Date().toLocaleString(),

customer:name,

mobile,

address,

city,

state,

pincode,

note,

payment:payment.value,

items:[...cart],

subtotal,

gst,

delivery,

discount,

total:grandTotal,

status:"Order Confirmed"

};

orders.unshift(order);

localStorage.setItem(

"orders",

JSON.stringify(orders)

);

/*==============================
TRACK ORDER
==============================*/

localStorage.setItem(

"currentOrder",

JSON.stringify(order)

);

/*==============================
CLEAR CART
==============================*/

cart=[];

localStorage.setItem(

"cart",

JSON.stringify(cart)

);

toast("Order Placed Successfully 🎉");

/*==============================
REDIRECT
==============================*/

setTimeout(()=>{

window.location.href="thankyou.html";

},1500);

}

/*==============================
COUNTERS
==============================*/

function updateCounters(){

const cartCount =
document.getElementById("cartCount");

const wishCount =
document.getElementById("wishCount");

const wishlist =
JSON.parse(
localStorage.getItem("wishlist")
)||[];

if(cartCount){

cartCount.innerHTML=cart.length;

}

if(wishCount){

wishCount.innerHTML=wishlist.length;

}

}

updateCounters();

/*==============================
LOAD
==============================*/

window.onload=()=>{

loadCheckout();

updateCounters();

};