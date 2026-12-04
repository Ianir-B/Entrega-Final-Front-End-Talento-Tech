let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
const contenedorCarrito = document.getElementById("contenedor-carrito");
const totalCarrito = document.getElementById("total-carrito");
let total = 0;

if (carrito.length === 0) {
    contenedorCarrito.textContent = "Tu carrito está vacío.";
} else {
    carrito.forEach(producto => {
        total += producto.precio * producto.cantidad;

        //Tarjeta
        const tarjeta = document.createElement("div");
        tarjeta.classList.add("item-carrito");
        contenedorCarrito.appendChild(tarjeta);

        //Imagen
        const imagen = document.createElement("img");
        imagen.src = producto.imagen;
        imagen.alt = producto.nombre;
        tarjeta.appendChild(imagen);

        //Nombre
        const nombre = document.createElement("h3");
        nombre.textContent = producto.nombre;
        tarjeta.appendChild(nombre);

        //Precio
        const precio = document.createElement("p");
        precio.textContent = `$${producto.precio}`;
        tarjeta.appendChild(precio);

        //Cantidad
        const cantidad = document.createElement("p");
        cantidad.textContent = `Cantidad: ${producto.cantidad}`;
        tarjeta.appendChild(cantidad);

        //Subtotal
        const subtotal = document.createElement("p");
        subtotal.textContent = `Subtotal: $${producto.precio * producto.cantidad}`;
        tarjeta.appendChild(subtotal);

        //Boton eliminar
        const botonEliminar = document.createElement("button");
        botonEliminar.textContent = "Eliminar";
        botonEliminar.addEventListener("click", () => {
            eliminarProducto(producto.id);
        });
        tarjeta.appendChild(botonEliminar);

    });
}

totalCarrito.textContent = total;

//Eliminar un producto del carrito
function eliminarProducto(id) {
    carrito = carrito.filter(producto => producto.id !== id);
    localStorage.setItem("carrito", JSON.stringify(carrito));
    location.reload();
}

