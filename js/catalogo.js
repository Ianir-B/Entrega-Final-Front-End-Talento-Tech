
const productos = [
    {id: 1, nombre: "Dark Side of the Moon", categoria: "Discos", precio: 25000, imagen: "../img/Dark side of the moon.jpg"},

    {id: 2, nombre: "Gibson", categoria: "Instrumentos", precio: 350000, imagen: "../img/Gibson.jpg"},

    {id: 3, nombre: "Deep Purple In Rock", categoria: "Vinilos", precio: 30000, imagen: "../img/Deep purple vinilo.jpg"}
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
    tarjeta.appendChild(botonCarrito);

    //Agregamos al catalogo
    contenedorProductos.appendChild(tarjeta);

});