import {agregarAlCarrito } from "./funcionesCarrito.js";
import {obtenerCarrito } from "./storage.js";
import {actualizarContador } from "./ui.js";

const renderizarProductos = () => {

  const contenedor = document.getElementById("contenedor-tarjetas");

  fetch("./data/productos.json")
    .then((response) => response.json())
    .then((data) => {
      data.forEach((producto) => {
        const tarjeta = document.createElement("article");
        tarjeta.classList.add("item");

        const gradiente = document.createElement ("div");
        gradiente.classList.add("item__gradiente");

        const img = document.createElement("img");
        img.src = `./${producto.img}`;
        img.alt = producto.nombre;

        const botones = document.createElement ("div");
        botones.classList.add("item__botones");

        const botonNombre = document.createElement ("button");
        botonNombre.classList.add("boton__nombre");
        botonNombre.classList.add("nombre");
        botonNombre.textContent = producto.nombre;

        const botonPrecio = document.createElement ("button");
        botonPrecio.classList.add("boton__precio");
        botonPrecio.textContent = `$${producto.precio}`;

        const botonTienda = document.createElement ("button");
        botonTienda.classList.add("boton__tienda");
        botonTienda.textContent = "🛒";

        botonTienda.addEventListener("click", () => { agregarAlCarrito(producto); });

        botones.appendChild(botonTienda);
        botones.appendChild(botonPrecio);
        botones.appendChild(botonNombre);
        //tarjeta.appendChild(gradiente);
        gradiente.appendChild(img);
        tarjeta.appendChild(gradiente)
        tarjeta.appendChild(botones);
        contenedor.appendChild(tarjeta);
        });
      })

    .catch((error) => console.log(error));
};
document.addEventListener("DOMContentLoaded", () => {
  const carrito = obtenerCarrito();
  actualizarContador(carrito);
  renderizarProductos();
});
