let sales = JSON.parse(localStorage.getItem("sales")) || [];

const table = document.getElementById("salesTable");

let chartInstance = null;

/* =========================
ALERTAS SWEETALERT
========================= */

function showAlert(message, type = 'success') {

Swal.fire({

toast: true,
position: 'top-end',
icon: type,
title: message,
showConfirmButton: false,
timer: 3000,
timerProgressBar: true,
background: '#18181b',
color: '#fff',

customClass: {

popup: 'rounded-3xl border border-zinc-700 shadow-2xl',
title: 'font-bold text-sm'

}

});

}

/* =========================
CONFIRMACIONES
========================= */

function confirmAction(title, text, callback){

Swal.fire({

title: title,
text: text,
icon: 'warning',

showCancelButton: true,

confirmButtonColor: '#ef4444',
cancelButtonColor: '#3f3f46',

confirmButtonText: 'Sí, continuar',
cancelButtonText: 'Cancelar',

background: '#18181b',
color: '#fff',

customClass: {

popup: 'rounded-3xl border border-zinc-700',
confirmButton: 'rounded-2xl',
cancelButton: 'rounded-2xl'

}

}).then((result)=>{

if(result.isConfirmed){

callback();

}else{

showAlert("Acción cancelada","info");

}

});

}

/* =========================
RENDERIZAR VENTAS
========================= */

function renderSales(){

table.innerHTML = "";

let totalGeneral = 0;

let products = {};

sales.forEach((sale,index)=>{

if(sale.items){

let productsHTML = "";

sale.items.forEach((item)=>{

totalGeneral += Number(item.price);

products[item.name] = (products[item.name] || 0) + 1;

productsHTML += `

<div class="bg-zinc-900 p-3 rounded-2xl mb-3 border border-zinc-700">

<div class="flex justify-between items-center">

<div class="flex gap-3 items-center">

<img 
src="${item.image}" 
class="w-20 h-20 rounded-2xl object-cover border border-zinc-700 shadow-lg">

<div>

<h3 class="font-bold text-lg text-white">
${item.name}
</h3>

<p class="text-green-400 font-black text-lg">
$${item.price}
</p>

<p class="text-zinc-400 text-sm mt-1">
${item.extras.length > 0 
? item.extras.join(", ")
: "Sin extras"}
</p>

</div>

</div>

</div>

</div>

`;

});

table.innerHTML += `

<tr class="hover:bg-zinc-800 transition">

<td colspan="6" class="p-5">

<div class="bg-zinc-950 border border-zinc-800 rounded-3xl p-5 shadow-2xl">

<div class="flex justify-between items-center mb-4">

<div>

<h2 class="text-2xl font-black text-cyan-400">
Pedido #${index + 1}
</h2>

<p class="text-zinc-400 mt-1">
${sale.date}
</p>

</div>

<div class="text-right">

<p class="text-zinc-400">
Total
</p>

<h2 class="text-3xl font-black text-green-400">
$${sale.total}
</h2>

</div>

</div>

${productsHTML}

<div class="flex flex-wrap gap-3 mt-4">

<button 
onclick="printFactura(${index})"
class="bg-cyan-500 hover:bg-cyan-400 px-4 py-3 rounded-2xl text-white font-bold transition hover:scale-105">

🖨 Imprimir Factura

</button>

<button 
onclick="deleteSale(${index})"
class="bg-red-500 hover:bg-red-400 px-4 py-3 rounded-2xl text-white font-bold transition hover:scale-105">

🗑 Eliminar

</button>

</div>

</div>

</td>

</tr>

`;

}

});

/* =========================
RESUMEN
========================= */

document.getElementById("dailySales").innerText = "$" + totalGeneral;

document.getElementById("totalOrders").innerText = sales.length;

/* =========================
PRODUCTO MÁS VENDIDO
========================= */

let top = "-";
let max = 0;

for(let product in products){

if(products[product] > max){

max = products[product];
top = product;

}

}

document.getElementById("topProduct").innerText = top;

/* =========================
GRAFICA
========================= */

renderChart(products);

}

/* =========================
GRAFICA
========================= */

function renderChart(products){

const ctx = document.getElementById("salesChart");

if(chartInstance){

chartInstance.destroy();

}

chartInstance = new Chart(ctx,{

type:'bar',

data:{

labels:Object.keys(products),

datasets:[{

label:'Cantidad Vendida',

data:Object.values(products),

backgroundColor:[
'#06b6d4',
'#8b5cf6',
'#22c55e',
'#f59e0b',
'#ef4444'
],

borderRadius:12,
borderWidth:0

}]

},

options:{

responsive:true,

plugins:{

legend:{

labels:{

color:'white'

}

}

},

scales:{

x:{

ticks:{

color:'white'

},

grid:{

color:'rgba(255,255,255,.05)'

}

},

y:{

ticks:{

color:'white'

},

grid:{

color:'rgba(255,255,255,.05)'

}

}

}

}

});

}

/* =========================
ELIMINAR PEDIDO
========================= */

window.deleteSale = function(index){

confirmAction(

"Eliminar Pedido",
"¿Deseas eliminar este pedido?",

()=>{

sales.splice(index,1);

localStorage.setItem("sales",JSON.stringify(sales));

renderSales();

showAlert("Pedido eliminado correctamente","success");

}

);

}

/* =========================
LIMPIAR TODAS LAS VENTAS
========================= */

window.clearSales = function(){

confirmAction(

"Eliminar Ventas",
"¿Deseas eliminar todas las ventas?",

()=>{

localStorage.removeItem("sales");

sales = [];

renderSales();

showAlert("Todas las ventas fueron eliminadas","success");

}

);

}

/* =========================
DESCARGAR PDF
========================= */

window.downloadPDF = function(){

const { jsPDF } = window.jspdf;

const doc = new jsPDF();

let y = 20;

doc.setFontSize(24);

doc.text("CEVIFISH - REPORTE",20,y);

y += 20;

sales.forEach((sale,index)=>{

doc.setFontSize(16);

doc.text(`Pedido #${index + 1}`,20,y);

y += 10;

sale.items.forEach((item)=>{

doc.setFontSize(12);

doc.text(`${item.name} - $${item.price}`,25,y);

y += 7;

doc.text(`Extras: ${item.extras.join(", ") || "Ninguno"}`,30,y);

y += 10;

});

doc.text(`TOTAL: $${sale.total}`,25,y);

y += 15;

if(y > 260){

doc.addPage();

y = 20;

}

});

doc.save("CEVIFISH_REPORTE.pdf");

showAlert("PDF descargado correctamente","success");

}

/* =========================
FACTURA
========================= */

window.printFactura = function(index){

const sale = sales[index];

if(!sale) return;

let productosHTML = "";

sale.items.forEach((item, i)=>{

productosHTML += `

<div style="margin-bottom:15px;">

<div style="display:flex;justify-content:space-between;font-size:16px;">

<span>
${i + 1}. ${item.name}
</span>

<span>
$${item.price}
</span>

</div>

<div style="font-size:13px;color:#555;margin-top:4px;">

Extras:
${item.extras.length > 0
? item.extras.join(", ")
: "Sin extras"}

</div>

</div>

`;

});

const ventana = window.open("","","width=400,height=700");

ventana.document.write(`

<html>

<head>

<title>Factura</title>

<style>

body{
font-family:monospace;
padding:20px;
width:300px;
}

.center{
text-align:center;
}

.line{
border-top:1px dashed black;
margin:12px 0;
}

.total{
font-size:22px;
font-weight:bold;
margin-top:20px;
text-align:right;
}

</style>

</head>

<body>

<div class="center">

<h2>CEVIFISH-LM</h2>

<p>Restaurant Premium</p>

<p>${sale.date}</p>

</div>

<div class="line"></div>

${productosHTML}

<div class="line"></div>

<div class="total">
TOTAL: $${sale.total}
</div>

<div class="line"></div>

<p class="center">
Gracias por su compra
</p>

<script>

window.onload = function(){

window.print();

setTimeout(function(){

window.close();

},1000);

}

</script>

</body>

</html>

`);

ventana.document.close();

showAlert("Factura enviada a impresión","info");

}

/* =========================
INICIAR
========================= */

renderSales();