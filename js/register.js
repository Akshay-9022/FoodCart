/*=========================================
FOODIFY
REGISTER.JS
FINAL
=========================================*/

/*==============================
USERS
==============================*/

let users =
JSON.parse(localStorage.getItem("users")) || [];

/*==============================
PASSWORD TOGGLE
==============================*/

const password =
document.getElementById("password");

const confirmPassword =
document.getElementById("confirmPassword");

document
.getElementById("togglePassword")
.onclick=function(){

if(password.type==="password"){

password.type="text";

this.innerHTML='<i class="fa-regular fa-eye-slash"></i>';

}else{

password.type="password";

this.innerHTML='<i class="fa-regular fa-eye"></i>';

}

};

document
.getElementById("toggleConfirmPassword")
.onclick=function(){

if(confirmPassword.type==="password"){

confirmPassword.type="text";

this.innerHTML='<i class="fa-regular fa-eye-slash"></i>';

}else{

confirmPassword.type="password";

this.innerHTML='<i class="fa-regular fa-eye"></i>';

}

};

/*==============================
REGISTER
==============================*/

document
.getElementById("registerForm")
.addEventListener("submit",function(e){

e.preventDefault();

const name =
document.getElementById("name").value.trim();

const email =
document.getElementById("email")
.value
.trim()
.toLowerCase();

const mobile =
document.getElementById("mobile")
.value
.trim();

const pass =
document.getElementById("password")
.value
.trim();

const confirm =
document.getElementById("confirmPassword")
.value
.trim();

const terms =
document.getElementById("terms").checked;

/*==============================
VALIDATION
==============================*/

if(name.length<3){

toast("Enter Valid Name");

return;

}

if(!email.includes("@")){

toast("Enter Valid Email");

return;

}

if(mobile.length!==10){

toast("Enter Valid Mobile");

return;

}

if(pass.length<6){

toast("Password must be 6 characters");

return;

}

if(pass!==confirm){

toast("Passwords do not match");

return;

}

if(!terms){

toast("Accept Terms & Conditions");

return;

}

/*==============================
CHECK EMAIL
==============================*/

const exists =
users.find(u=>u.email===email);

if(exists){

toast("Email Already Registered");

return;

}

/*==============================
SAVE USER
==============================*/

const user={

id:Date.now(),

name:name,

email:email,

mobile:mobile,

password:pass,

joined:new Date().toLocaleDateString()

};

users.push(user);

localStorage.setItem(

"users",

JSON.stringify(users)

);



/*==============================
CREATE USER ORDERS
==============================*/

const orderKey =
"orders_"+email;

if(!localStorage.getItem(orderKey)){

localStorage.setItem(

orderKey,

JSON.stringify([])

);

}

/*==============================
SUCCESS
==============================*/
/*==============================
SUCCESS
==============================*/

toast("🎉 Registration Successful");

setTimeout(()=>{

    // Register नंतर user login नसावा
    localStorage.removeItem("currentUser");

    // Login Page वर पाठव
    window.location.replace("login.html");

},1500);

/*==============================
TOAST
==============================*/

function toast(message){

const old =
document.querySelector(".toast");

if(old){

old.remove();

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
});