const container = document.getElementById("ordersContainer");

const orders = JSON.parse(localStorage.getItem("orders")) || [];

if (orders.length === 0) {

container.innerHTML = `

<div class="empty-orders">

<img src="images/app/empty-order.png">

<h2>No Orders Yet</h2>

<p>Your ordered food will appear here.</p>

<a href="menu.html" class="track-btn">

Order Food

</a>

</div>

`;

}

else{

container.innerHTML="";

orders.forEach((order,index)=>{

let itemsHTML="";

order.items.forEach(item=>{

itemsHTML+=`

<div class="order-food">

<img src="${item.image}">

<div class="food-details">

<h3>${item.name}</h3>

<p>${item.restaurant || "Foodify"}</p>

<span>

Qty : ${item.qty}

</span>

</div>

<div class="food-price">

₹${item.price}

</div>

</div>

`;

});

container.innerHTML+=`

<div class="order-card">

<div class="order-header">

<div>

<h2>

Order #${order.id}

</h2>

<p>

${order.date}

</p>

</div>

<span class="status">

${order.status}

</span>

</div>

${itemsHTML}

<div class="order-footer">

<h3>

Total : ${order.total}

</h3>

<div>

<a href="trackorder.html"

class="track-btn">

Track Order

</a>

<button

class="invoice-btn"

onclick="reOrder(${index})">

Reorder

</button>

</div>

</div>

</div>

`;

});

}

function reOrder(index){

localStorage.setItem(

"cart",

JSON.stringify(orders[index].items)

);

alert("Items Added To Cart");

location.href="cart.html";

}