
var nombre = prompt("Introduzca su nombre: ","");
var contact = confirm("Queres hacernos una consulta?");
var elemento1 = document.getElementById("boxf22");
    
if (contact) {
	elemento1.style.display = "block"
	elemento1.innerHTML = ("<h4>Hola " + nombre + ", bienvenido a nuestra tienda. Esperamos que consigas los libros que estas buscando.</h4>");
	elemento1.style.textAlign = "center"
	elemento1.style.color = "#03a1fcff"
	elemento1.style.fontFamily = "Nerko One"
	elemento1.style.fontSize = "20px"
	elemento1.style.backgroundColor = "white"
	elemento1.style.marginLeft = "auto"
	elemento1.style.marginRight = "auto"
} else {
	elemento1.style.display = "none"
}





