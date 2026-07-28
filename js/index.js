/*=========================================
FOODIFY USER LOGIN SYSTEM
=========================================*/

const currentUser = JSON.parse(localStorage.getItem("currentUser"));

const loginBtn = document.getElementById("loginBtn");
const userMenu = document.getElementById("userMenu");
const userName = document.getElementById("userNameNav");
const logoutBtn = document.getElementById("logoutBtn");

const userBtn = document.getElementById("userBtn");
const userDropdown = document.getElementById("userDropdown");

/*==============================
CHECK LOGIN
==============================*/

if(currentUser){

    loginBtn.style.display = "none";

    userMenu.style.display = "block";

    userName.textContent = currentUser.name;

}else{

    loginBtn.style.display = "inline-flex";

    userMenu.style.display = "none";

}

/*==============================
DROPDOWN
==============================*/

if(userBtn){

userBtn.onclick = function(e){

e.stopPropagation();

userDropdown.classList.toggle("active");

};

}

document.addEventListener("click",function(){

if(userDropdown){

userDropdown.classList.remove("active");

}

});

/*==============================
LOGOUT
==============================*/

if(logoutBtn){

logoutBtn.onclick=function(e){

e.preventDefault();

/* Remove Login */

localStorage.removeItem("currentUser");

/* Close Dropdown */

userDropdown.classList.remove("active");

/* Hide User */

userMenu.style.display="none";

/* Show Login */

loginBtn.style.display="inline-flex";

/* Redirect */

window.location.href="index.html";

};

}