/*=========================================
FOODIFY
LOGIN.JS
FINAL
=========================================*/

/*==============================
USERS
==============================*/

const users =
JSON.parse(localStorage.getItem("users")) || [];

/*==============================
PASSWORD TOGGLE
==============================*/

const password =
document.getElementById("password");

const toggle =
document.getElementById("togglePassword");

if(toggle){

toggle.addEventListener("click",()=>{

if(password.type==="password"){

password.type="text";

toggle.innerHTML='<i class="fa-regular fa-eye-slash"></i>';

}
else{

password.type="password";

toggle.innerHTML='<i class="fa-regular fa-eye"></i>';

}

});

}

/*==============================
LOGIN
==============================*/

const form =
document.getElementById("loginForm");

form.addEventListener("submit",function(e){

e.preventDefault();

const email =
document.getElementById("email")
.value
.trim()
.toLowerCase();

const pass =
document.getElementById("password")
.value
.trim();

const remember =
document.getElementById("remember").checked;

/*==============================
CHECK USER
==============================*/

const user =
users.find(u=>

u.email.toLowerCase()===email &&
u.password===pass

);

if(!user){

toast("❌ Invalid Email or Password");

return;

}

/*==============================
SAVE LOGIN
==============================*/

localStorage.setItem(

"currentUser",

JSON.stringify(user)

);

if(remember){

localStorage.setItem(

"rememberUser",

email

);

}
else{

localStorage.removeItem(

"rememberUser"

);

}

toast("✅ Login Successful");

setTimeout(()=>{

const redirect =
localStorage.getItem("redirectAfterLogin");

if(redirect){

localStorage.removeItem("redirectAfterLogin");

location.href=redirect;

}
else{

location.href="index.html";

}

},1200);

});

/*==============================
AUTO FILL
==============================*/

const rememberEmail =
localStorage.getItem("rememberUser");

if(rememberEmail){

document.getElementById("email").value =
rememberEmail;

document.getElementById("remember").checked=true;

}

/*==============================
TOAST
==============================*/

function toast(message){

const old =
document.querySelector(".toast");

if(old){

old.remove();

}

const div =
document.createElement("div");

div.className="toast";

div.innerHTML=`

<i class="fa-solid fa-circle-check"></i>

<span>${message}</span>

`;

document.body.appendChild(div);

setTimeout(()=>{

div.classList.add("show");

},50);

setTimeout(()=>{

div.classList.remove("show");

setTimeout(()=>{

div.remove();

},300);

},2500);

}