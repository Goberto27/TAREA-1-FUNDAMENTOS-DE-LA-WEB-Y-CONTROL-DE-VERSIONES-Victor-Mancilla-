console.log("Desarrollado por: Victor");

const formulario = document.getElementById('miFormulario');
const btnEnviar = document.getElementById('btnEnviar');

formulario.addEventListener('submit', function(event) {
    event.preventDefault();
    
    const nombreUsuario = document.getElementById('nombre').value;


    alert("¡Hola " + nombreUsuario + "! Gracias por hacer clic.");
});