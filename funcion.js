let cart = [];
let selectedProduct = null;

/* PRODUCTOS */

const products = {

megaBurger:{
name:"Filete de res a la plancha",
price:12,
image:"174003315_3761984753923855_7706890909680289155_n.jpg",
extras:[
"Queso extra",
"Papas fritas",
"Coca Cola",
"Bacon"
]
},

pizzaSupreme:{
name:"Pizza Supreme",
price:18,
image:"6.jpg",
extras:[
"Extra queso",
"Pepsi",
"Orilla rellena",
"Salsa especial"
]
},

ceviche:{
name:"Ceviche",
price:10,
image:"8.webp",
extras:[
"Galletas",
"Chile extra",
"Coca Cola"
]
},

sopaRes:{
name:"Sopa de res",
price:10,
image:"12.jpeg",
extras:[
"Tortilla",
"Chile",
"Coca Cola"
]
},

tacos:{
name:"Ceviche de camaron",
price:22,
image:"10.jpeg",
extras:[
"Guacamole",
"Nachos",
"Queso extra",
"Pepsi"
]
}

};

/* ABRIR MODAL */

function openExtrasModal(productKey){

selectedProduct = products[productKey];

const container = document.getElementById("extrasContainer");

container.innerHTML = "";

selectedProduct.extras.forEach((extra)=>{

container.innerHTML += `

<label class="extra-item flex items-center justify-between p-4 rounded-2xl bg-zinc-900 border border-zinc-700 mt-3">

<span class="font-bold text-lg">
${extra}
</span>

<input
type="checkbox"
value="${extra}"
class="w-5 h-5 accent-cyan-500">

</label>

`;

});

document.getElementById("extrasModal").style.display = "flex";

}

/* CERRAR MODAL */

function closeExtrasModal(){

document.getElementById("extrasModal").style.display = "none";

}

/* AGREGAR AL CARRITO */

function confirmAddToCart(){

const checked = document.querySelectorAll('#extrasContainer input:checked');

let extras = [];

checked.forEach((item)=>{

extras.push(item.value);

});

cart.push({

id: Date.now(),

name:selectedProduct.name,
price:selectedProduct.price,
image:selectedProduct.image,
extras:extras,
date:new Date().toLocaleString()

});

renderCart();

closeExtrasModal();

showToast(selectedProduct.name + " agregado");

}

/* RENDER DEL CARRITO */

function renderCart(){

const cartContainer = document.getElementById("cart");

cartContainer.innerHTML = "";

let total = 0;

cart.forEach((item,index)=>{

total += Number(item.price);

cartContainer.innerHTML += `

<div class="cart-item bg-zinc-900 border border-zinc-800 rounded-3xl p-4 mb-4">

<div class="flex gap-4">

<img
src="${item.image}"
class="w-24 h-24 rounded-2xl object-cover border border-zinc-700 shadow-lg">

<div class="flex-1">

<div class="flex justify-between items-start gap-4">

<div>

<h3 class="font-black text-xl">
${item.name}
</h3>

<p class="text-green-400 font-black mt-1">
$${item.price}
</p>

${
item.extras.length > 0
?
`
<div class="mt-3 glass px-3 py-2 rounded-2xl">

<p class="text-cyan-300 text-sm font-bold">
Extras
</p>

<p class="text-zinc-300 text-sm mt-1">
${item.extras.join(', ')}
</p>

</div>
`
:
""
}

</div>

<button
onclick="removeItem(${index})"
class="w-10 h-10 rounded-xl bg-red-500 hover:bg-red-400 font-black text-white">

×

</button>

</div>

</div>

</div>

</div>

`;

});

document.getElementById("total").innerText = "$" + total;

document.getElementById("cartCount").innerText = cart.length;

}

/* ELIMINAR PRODUCTO */

function removeItem(index){

cart.splice(index,1);

renderCart();

showToast("Producto eliminado");

}

/* GUARDAR PEDIDO EN REGISTRO.HTML */

function saveOrder(){

if(cart.length === 0){

showToast("Agrega productos primero");

return;

}

/* OBTENER VENTAS */

let sales = JSON.parse(localStorage.getItem("sales")) || [];

/* CREAR PEDIDO */

const order = {

id: Date.now(),

items: [...cart],

total: cart.reduce((acc,item)=> acc + Number(item.price),0),

date: new Date().toLocaleString()

};

/* GUARDAR PEDIDO */

sales.push(order);

localStorage.setItem("sales", JSON.stringify(sales));

/* LIMPIAR CARRITO */

cart = [];

renderCart();

/* MENSAJE */

showToast("Pedido enviado al registro");

/* IR A REGISTRO.HTML */

setTimeout(()=>{

window.location.href = "registro.html";

},1200);

}

/* SCROLL */

function scrollToCart(){

document.getElementById("cartSection").scrollIntoView({
behavior:"smooth"
});

}

/* TOAST */

function showToast(message){

const toast = document.getElementById("toast");

toast.innerText = message;

toast.style.opacity = "1";
toast.style.transform = "translateY(0px) scale(1)";

setTimeout(()=>{

toast.style.opacity = "0";
toast.style.transform = "translateY(-30px) scale(.9)";

},2500);

}

/* LOADER */

let progress = 0;

const loader = document.getElementById("loader");
const loaderBar = document.getElementById("loaderProgress");
const loaderText = document.getElementById("loaderText");

const messages = [

"Cargando menú...",
"Preparando cocina...",
"Sincronizando pedidos...",
"Iniciando experiencia premium..."

];

const interval = setInterval(()=>{

progress += 25;

loaderBar.style.width = progress + "%";

loaderText.innerText = messages[(progress / 25) - 1];

if(progress >= 100){

clearInterval(interval);

setTimeout(()=>{

loader.style.opacity = "0";
loader.style.visibility = "hidden";

},800);

}

},700);

/* ENVIAR AL REGISTRO */

function sendToRegister(){

saveOrder();

}