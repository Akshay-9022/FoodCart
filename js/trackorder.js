/*=========================================
FOODIFY TRACK ORDER.JS
PART 1
=========================================*/

const orders = JSON.parse(localStorage.getItem("orders")) || [];

if (orders.length === 0) {
    window.location.href = "orders.html";
}

const order = orders[0];

/*========================
LOAD ORDER
=========================*/

document.getElementById("orderId").textContent = order.id || "FD0001";
document.getElementById("paymentMethod").textContent = order.payment || "Cash On Delivery";
document.getElementById("deliveryAddress").textContent = order.address || "";
document.getElementById("fullAddress").textContent = order.address || "";

document.getElementById("subTotal").textContent =
"₹" + (order.subtotal || 0);

document.getElementById("gstTotal").textContent =
"₹" + (order.gst || 0);

document.getElementById("grandTotal").textContent =
"₹" + (order.total || 0);

/*========================
LOAD ITEMS
=========================*/

const orderItems = document.getElementById("orderItems");

orderItems.innerHTML = "";

order.items.forEach(item=>{

orderItems.innerHTML += `

<div class="order-item">

<img src="${item.image}" alt="">

<div class="order-info">

<h4>${item.name}</h4>

<p>${item.restaurant}</p>

<p>Qty : ${item.qty}</p>

</div>

<div class="order-price">

₹${item.price * item.qty}

</div>

</div>

`;

});

/*========================
ETA TIMER
=========================*/

let minutes = 20;

const eta = document.getElementById("etaTime");

eta.innerHTML = minutes + " min";

const etaTimer = setInterval(()=>{

minutes--;

if(minutes <= 0){

clearInterval(etaTimer);

eta.innerHTML = "Arrived";

return;

}

eta.innerHTML = minutes + " min";

},60000);

/*========================
COUNTERS
=========================*/

const cart =
JSON.parse(localStorage.getItem("cart")) || [];

const wishlist =
JSON.parse(localStorage.getItem("wishlist")) || [];

const cartCount =
document.getElementById("cartCount");

const wishCount =
document.getElementById("wishCount");

if(cartCount){

cartCount.innerHTML = cart.length;

}

if(wishCount){

wishCount.innerHTML = wishlist.length;

}
/*=========================================
FOODIFY TRACK ORDER.JS
PART 2
=========================================*/

/*==============================
TIMELINE
==============================*/

const progressBar = document.getElementById("progressBar");

const step2 = document.getElementById("step2");
const step3 = document.getElementById("step3");
const step4 = document.getElementById("step4");

setTimeout(()=>{

step2.classList.add("active");

progressBar.style.width="50%";

toast("👨‍🍳 Restaurant Started Preparing");

},5000);

setTimeout(()=>{

step3.classList.add("active");

progressBar.style.width="75%";

toast("🛵 Delivery Partner Picked Your Order");

},15000);

setTimeout(()=>{

step4.classList.add("active");

progressBar.style.width="100%";

document.querySelector(".status-card")
.classList.add("delivered");

toast("🎉 Order Delivered Successfully");

},30000);

/*==============================
RATING
==============================*/

let rating=0;

const stars=document.querySelectorAll(".stars i");

stars.forEach((star,index)=>{

star.addEventListener("click",()=>{

rating=index+1;

stars.forEach((s,i)=>{

if(i<rating){

s.classList.remove("fa-regular");

s.classList.add("fa-solid");

s.classList.add("active");

}else{

s.classList.remove("fa-solid");

s.classList.add("fa-regular");

s.classList.remove("active");

}

});

});

});

const submitRating=document.getElementById("submitRating");

if(submitRating){

submitRating.onclick=function(){

if(rating===0){

toast("Please Select Rating ⭐");

return;

}

toast("❤️ Thanks For Rating!");

};

}

/*==============================
CALL RIDER
==============================*/

const callBtn=document.getElementById("callRider");

if(callBtn){

callBtn.onclick=function(){

toast("📞 Calling Delivery Partner...");

};

}

/*==============================
CHAT RIDER
==============================*/

const chatBtn=document.getElementById("chatRider");

if(chatBtn){

chatBtn.onclick=function(){

toast("💬 Chat Feature Coming Soon");

};

}

/*==============================
REORDER
==============================*/

const reorderBtn=document.getElementById("reorderBtn");

if(reorderBtn){

reorderBtn.onclick=function(){

localStorage.setItem(

"cart",

JSON.stringify(order.items)

);

toast("🛒 Items Added To Cart");

setTimeout(()=>{

location.href="cart.html";

},1200);

};

}

/*==============================
CANCEL ORDER
==============================*/

const cancelBtn=document.getElementById("cancelOrder");

if(cancelBtn){

cancelBtn.onclick=function(){

const yes=confirm(

"Are you sure you want to cancel this order?"

);

if(!yes){

return;

}

orders.shift();

localStorage.setItem(

"orders",

JSON.stringify(orders)

);

toast("❌ Order Cancelled");

setTimeout(()=>{

location.href="orders.html";

},1500);

};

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