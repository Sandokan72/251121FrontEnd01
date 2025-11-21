/*creo una funcion para agregar un producto al carrito, incluyendo la suma de la cantidad de productos si el item ya existe. Uso array de objetos para representar el carrito y una funcion que verifica si el producto ya está en el array. Estructura de cada objeto dentro del array:
{ id: 1,
  nombre: "Camiseta",
  precio: 25.00,
  cantidad: 1 }
*/

//Definimos el carrito como un array global
let carrito = [];

//Funcion agregarAlCarrito

function agregarAlCarrito(nuevoProducto) {
  //Buscar si el producto ya existe en el carrito
  const productoExistente = carrito.find(item => item.id === nuevoProducto.id);

  if (productoExistente) {
    //Si existe: sumar 1 a la cantidad del producto
    productoExistente.cantidad += 1;
    console.log(`¡Producto ID ${nuevoProducto.id} ya estaba! Se actualizó la cantidad a: ${productoExistente.cantidad}`);
  } else {
    //Si no existe: Agregar el producto al carrito con cantidad inicial de 1
    nuevoProducto.cantidad = 1; 
    carrito.push(nuevoProducto);
    console.log(`Nuevo producto agregado al carrito: ${nuevoProducto.nombre}`);
  }

  //Mostrar el carrito actualizado
  console.log("Estado actual del carrito:", carrito);

  //actualizo la vista:
  mostrarCarritoEnHTML();
}



/*funcion que obtiene los datos del producto al hacer click y llame a agregarAlCarrito.*/ 

//base de datos de productos
const productosDB = [
    { id: 1, nombre: "Camiseta", precio: 25 },
    { id: 2, nombre: "Pantalón", precio: 40 },
    { id: 3, nombre: "Zapatillas", precio: 60 }
];

function manejarClick(productoId) {
    //Encontrar el objeto completo del producto
    const productoAAnadir = productosDB.find(p => p.id === productoId);

    if (productoAAnadir) {
        //Llamar a la función principal
        agregarAlCarrito(productoAAnadir);
    } else {
        console.error("Producto no encontrado.");
    }
}

/*funcion para calcular el total de la compra, que itera sobre todos los productos en el carrito y suma el costo basado en el precio y la cantidad.*/

function calcularTotal() {
  //Uso metodo 'reduce' para iterar sobre el array 'carrito' y acumular el total.
  const totalCompra = carrito.reduce((acumulador, producto) => {
    //costo por ítem: precio * cantidad
    const costoItem = producto.precio * producto.cantidad;
    //sumo el costo del ítem al acumulador
    return acumulador + costoItem;
  }, 0); // El 0 es el valor inicial del acumulador
  return totalCompra; 
}

const totalCompra = calcularTotal();
console.log(`El total de la compra es: ${totalCompra}`);

//Integracion con HTML. Para mostrar este total al usuario
function actualizarVista() {
  const totalElemento = document.getElementById('total-carrito');
  const totalCalculado = calcularTotal();
  
  if (totalElemento) {
      totalElemento.textContent = `Total: $${totalCalculado}`;
  }
}


function mostrarCarritoEnHTML() {
  const cuerpoTabla = document.getElementById('cuerpo-tabla-carrito');
  
  //Limpiar el contenido anterior de la tabla
  cuerpoTabla.innerHTML = ''; 

  //Generar las filas de la tabla
  if (carrito.length === 0) {
    cuerpoTabla.innerHTML = '<tr><td colspan="5">El carrito está vacío.</td></tr>';
  } else {
    carrito.forEach(producto => {
      //Calcular el subtotal de la fila
      const subtotal = producto.precio * producto.cantidad;

      //Crear el código HTML para una nueva fila (<tr>)
      const filaHTML = `
        <tr>
          <td>${producto.nombre}</td>
          <td>$${producto.precio.toFixed(2)}</td>
          <td>
            <button onclick="modificarCantidad(${producto.id}, -1)">-</button>
            ${producto.cantidad}
            <button onclick="modificarCantidad(${producto.id}, 1)">+</button>
          </td>
          <td>$${subtotal.toFixed(2)}</td>
          <td>
            <button onclick="eliminarProducto(${producto.id})" class="btn-eliminar">Eliminar</button>
          </td>
        </tr>
      `;
      
      //Añadir la fila al cuerpo de la tabla
      cuerpoTabla.innerHTML += filaHTML;
    });
  }

  //Llama a la función que calcula y actualiza el total
  actualizarTotalVista();
  actualizarTotalFinal();
}

function actualizarTotalVista() {
  const totalElemento = document.getElementById('total-carrito');
  const totalCalculado = calcularTotal(); // Reutilizamos la función anterior

  if (totalElemento) {
      totalElemento.textContent = `Total: $${totalCalculado}`;
  }
}

//modificarCantidad busca el producto por su id y ajusta su cantidad.

function modificarCantidad(productoId, cambio) {
  //Buscar el producto en el carrito
  const productoAjustar = carrito.find(item => item.id === productoId);

  if (productoAjustar) {
    //Aplicar el cambio
    productoAjustar.cantidad += cambio;

    //Controlar que la cantidad no sea menor a 1. Si la cantidad llega a 0, lo eliminamos.
    if (productoAjustar.cantidad < 1) {
      eliminarProducto(productoId);
    } else {
      // Si la cantidad es válida (>= 1)
      mostrarCarritoEnHTML();
      console.log(`Cantidad de ${productoAjustar.nombre} actualizada a ${productoAjustar.cantidad}`);
    }
  }
}

//eliminarProducto filtra el array carrito para quitar el producto cuyo id coincida.

function eliminarProducto(productoId) {
  //uso filter para crear un nuevo array que excluya el producto a eliminar.
  //el nuevo carrito solo contiene los ítems cuyo ID no coincida con el ID a eliminar.
  const carritoFiltrado = carrito.filter(item => item.id !== productoId);

  //Reemplaza el carrito original con el nuevo carrito filtrado
  carrito = carritoFiltrado;
  
  //Actualiza la vista
  mostrarCarritoEnHTML();
  console.log(`Producto con ID ${productoId} ha sido eliminado del carrito.`);
}

function vaciarCarrito() {
  carrito = [];  //vacio el carrito
  console.log("El carrito ha sido vaciado."); //aviso al usuario
  //actualizo la vista del carrito
  mostrarCarritoEnHTML(); 
  actualizarTotalFinal();
}

//preparacion y actualizacion del Total

function actualizarTotalFinal() {
  const totalCalculado = calcularTotal();
  const totalElemento = document.getElementById('total-final');

  //Obtener el botón por su ID
  const botonFinalizar = document.getElementById('btn-finalizar-compra');

  totalElemento.textContent = `$${totalCalculado}`;

  //Habilitar/Deshabilitar el botón si el carrito tiene productos
  if (botonFinalizar) {
    if (carrito.length > 0) {
      botonFinalizar.disabled = false;
      botonFinalizar.textContent = `Finalizar Compra ($${totalCalculado})`;
    } else {
      botonFinalizar.disabled = true;
      botonFinalizar.textContent = `Finalizar Compra (Carrito Vacío)`;
    }
  }
}

/*Manejo del Envío del Formulario. Capturo el evento submit para prevenir que la página se recargue y ejecutar la lógica de la compra.*/

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('formulario-compra');
    
    //Agregar el 'event listener' al formulario
    form.addEventListener('submit', function(evento) {
        //Detiene el comportamiento por defecto de recargar la página
        evento.preventDefault(); 
        //Ejecuta la simulación de la compra
        simularCompra();
    });
});

function simularCompra() {
    if (carrito.length === 0) {
        alert("¡Tu carrito está vacío! Agrega productos antes de finalizar la compra.");
        return;
    }

    //Obtener los datos del formulario
    const nombre = document.getElementById('nombre').value;
    const total = calcularTotal();
    
    //procesamiento
    console.log(`Procesando compra de ${nombre} por un total de $${total}...`);
    
    // --- Lógica de Éxito de Compra ---
    
    //Notificación al usuario
    alert(`¡Gracias por tu compra, ${nombre}! El total de $${total} ha sido procesado (simulado).`);
    
    //Vaciar el carrito y limpiar el formulario
    vaciarCarrito(); // Reutilizamos tu función de vaciar carrito
    document.getElementById('formulario-compra').reset(); // Limpia los campos
}

