
const productos = [
    {id: 1, nombre: "Dark Side of the Moon", categoria: "Discos", precio: 25000, imagen: "../img/Dark side of the moon.jpg"},

    {id: 2, nombre: "Gibson", categoria: "Instrumentos", precio: 350000, imagen: "../img/Gibson.jpg"},

    {id: 3, nombre: "Deep Purple In Rock", categoria: "Vinilos", precio: 30000, imagen: "../img/Deep purple vinilo.jpg"},

    {id: 4, nombre: "Fear of the Dark", categoria: "Discos", precio: 27000, imagen: "../img/Fear of the Dark.jpg"},

    {id: 5, nombre: "Fragile", categoria: "Vinilos", precio: 80000, imagen: "../img/fragile.jpg"},

    {id: 6, nombre: "Teclado Yamaha", categoria: "Instrumentos", precio: 200000, imagen: "../img/teclado.jpg"},

    {id: 7, nombre: "Appetite for Destruction", categoria: "Discos", precio: 33000, imagen: "../img/apetite for destrucition.jpg"},

    {id: 8, nombre: "Brothers in Arms", categoria: "Discos", precio: 42000, imagen: "../img/bia.jpg"},

    {id: 9, nombre: "Genesis", categoria: "Discos", precio: 47000, imagen: "../img/genesis.jpg"}

];

const contenedorProductos = document.getElementById("contenedor-productos");


//Generacion dinamica

productos.forEach(producto => {

    //Tarjeta
    const tarjeta = document.createElement("div");
    tarjeta.classList.add("card-producto");

    //Imagen
    const imagen = document.createElement("img");
    imagen.src = producto.imagen;
    imagen.alt = producto.nombre;
    tarjeta.appendChild(imagen);

    //Nombre
    const nombre = document.createElement("h3");
    nombre.textContent = producto.nombre;
    tarjeta.appendChild(nombre);

    //Categoría
    const categoria = document.createElement("p");
    categoria.textContent = producto.categoria;
    tarjeta.appendChild(categoria);

    //Precio
    const precio = document.createElement("p");
    precio.classList.add("precio");
    precio.textContent = `$${producto.precio}`;
    tarjeta.appendChild(precio);

    //Boton
    const botonCarrito = document.createElement("button");
    botonCarrito.textContent = "Agregar al carrito";
    botonCarrito.addEventListener("click", () => {
        agregarAlCarrito(producto);
    });
    tarjeta.appendChild(botonCarrito);

    //Agregamos al catalogo
    contenedorProductos.appendChild(tarjeta);

});

function agregarAlCarrito(producto) {
    let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
    const indiceExistente = carrito.findIndex(item => item.id === producto.id);
    if (indiceExistente !== -1) {
        carrito[indiceExistente].cantidad++;
    }
    else {
        carrito.push({
            id: producto.id,
            nombre: producto.nombre,
            categoria: producto.categoria,
            precio: producto.precio,
            imagen: producto.imagen,
            cantidad: 1
        });
    }
    localStorage.setItem("carrito", JSON.stringify(carrito));
}