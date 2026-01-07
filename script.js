let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

const contador = document.getElementById("contador");
const listaCarrito = document.getElementById("lista-carrito");
const total = document.getElementById("total");
const carritoDiv = document.getElementById("carrito");

document.getElementById("btn-carrito").onclick = () => {
  carritoDiv.classList.toggle("oculto");
  renderCarrito();
};

function agregarCarrito(nombre, precio) {
  const producto = carrito.find(p => p.nombre === nombre);
  if (producto) {
    producto.cantidad++;
  } else {
    carrito.push({ nombre, precio, cantidad: 1 });
  }
  guardar();
}

function eliminarProducto(nombre) {
  carrito = carrito.filter(p => p.nombre !== nombre);
  guardar();
}

function renderCarrito() {
  listaCarrito.innerHTML = "";
  let suma = 0;

  carrito.forEach(p => {
    suma += p.precio * p.cantidad;
    listaCarrito.innerHTML += `
      <p>${p.nombre} x${p.cantidad} - $${p.precio * p.cantidad}
      <button onclick="eliminarProducto('${p.nombre}')">❌</button></p>
    `;
  });

  total.textContent = suma;
  contador.textContent = carrito.length;
}

function guardar() {
  localStorage.setItem("carrito", JSON.stringify(carrito));
  renderCarrito();
}

function cerrarCarrito() {
  carritoDiv.classList.add("oculto");
}

function finalizarCompra() {
  alert("¡Gracias por tu compra!");
  carrito = [];
  guardar();
}

function finalizarCompra() {
  document.getElementById("pago").classList.remove("oculto");
  mostrarResumen();
}


function pagar() {
  alert("Pedido registrado ✅");

  enviarWhatsApp("Tarjeta (simulada)");
  vaciarCarrito();

  document.getElementById("pago").classList.add("oculto");
}


function cancelarCompra() {
  document.getElementById("pago").classList.add("oculto");
}

function vaciarCarrito() {
  carrito = [];
  localStorage.removeItem("carrito");
  document.getElementById("lista-carrito").innerHTML = "";
  document.getElementById("total").textContent = "0";
}

function enviarWhatsApp(metodo) {
  let mensaje = "🛍️ *Nuevo pedido*%0A%0A";

  carrito.forEach(p => {
    mensaje += `• ${p.nombre} x${p.cantidad} = $${p.precio * p.cantidad}%0A`;
  });

  mensaje += `%0A💰 Total: $${total.textContent}`;
  mensaje += `%0A💳 Pago: ${metodo}`;

  mensaje += `%0A%0A📦 *Dirección de envío*`;
  mensaje += `%0A👤 ${document.getElementById("nombreEnvio").value}`;
  mensaje += `%0A🏠 ${document.getElementById("direccion").value}`;
  mensaje += `%0A🏙️ ${document.getElementById("ciudad").value}`;
  mensaje += `%0A📮 CP: ${document.getElementById("codigoPostal").value}`;

  let numero = "5219241789298";
  window.open(`https://wa.me/${numero}?text=${mensaje}`, "_blank");
}


function mostrarResumen() {
  const contenedor = document.getElementById("resumen-productos");
  contenedor.innerHTML = "";
  let suma = 0;

  carrito.forEach(p => {
    suma += p.precio * p.cantidad;
    contenedor.innerHTML += `
      <p>${p.nombre} x${p.cantidad} - $${p.precio * p.cantidad}</p>
    `;
  });

  document.getElementById("total-resumen").textContent = suma;
}
