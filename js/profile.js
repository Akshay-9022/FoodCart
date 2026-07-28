/*=========================================
FOODIFY
PROFILE.JS
PART 1
=========================================*/

/*==============================
CURRENT USER
==============================*/

const currentUser =
JSON.parse(localStorage.getItem("currentUser"));

if(!currentUser){

window.location.href="login.html";

}

/*==============================
LOAD USER
==============================*/

document.getElementById("userName").textContent =
currentUser.name;

document.getElementById("fullName").textContent =
currentUser.name;

document.getElementById("userEmail").textContent =
currentUser.email;

document.getElementById("email").textContent =
currentUser.email;

document.getElementById("mobile").textContent =
currentUser.mobile || "Not Available";

document.getElementById("joined").textContent =
currentUser.joined || "Today";

/*==============================
LOAD USER ORDERS
==============================*/

const orderKey =
"orders_" + currentUser.email;

const orders =
JSON.parse(localStorage.getItem(orderKey)) || [];

document.getElementById("totalOrders").textContent =
orders.length;

/*==============================
WISHLIST
==============================*/

const wishlist =
JSON.parse(localStorage.getItem("wishlist")) || [];

document.getElementById("wishlistCount").textContent =
wishlist.length;

/*==============================
TOTAL SAVED
==============================*/

let saved = 0;

orders.forEach(order=>{

saved += order.discount || 0;

});

document.getElementById("savedMoney").textContent =
"₹" + saved;
/*=========================================
FOODIFY
PROFILE.JS
PART 2
=========================================*/

/*==============================
CHANGE PHOTO
==============================*/

const changePhoto =
document.getElementById("changePhoto");

if(changePhoto){

changePhoto.onclick=function(){

toast("📷 Change Photo Feature Coming Soon");

};

}

/*==============================
EDIT ADDRESS
==============================*/

const editAddress =
document.querySelector(".edit-address");

if(editAddress){

editAddress.onclick=function(){

toast("📍 Address Update Feature Coming Soon");

};

}

/*==============================
LOGOUT
==============================*/

const logoutBtn =
document.getElementById("logoutBtn");

if(logoutBtn){

logoutBtn.onclick=function(){

const yes = confirm(
"Are you sure you want to Logout?"
);

if(!yes){

return;

}

localStorage.removeItem("currentUser");

toast("👋 Logged Out Successfully");

setTimeout(()=>{

window.location.href="login.html";

},1000);

};

}

/*==============================
TOAST
==============================*/

function toast(message){

const oldToast =
document.querySelector(".toast");

if(oldToast){

oldToast.remove();

}

const toast =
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

},2500);

}

/*==============================
ANIMATION
==============================*/

const cards =
document.querySelectorAll(
".info-card,.stats-card,.action-card,.address-card,.logout-card"
);

cards.forEach((card,index)=>{

card.style.opacity="0";

card.style.transform="translateY(40px)";

setTimeout(()=>{

card.style.transition=".6s ease";

card.style.opacity="1";

card.style.transform="translateY(0)";

},index*180);

});