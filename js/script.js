console.log("Desarrollado por: Victor");

const formulario = document.getElementById('miFormulario');
const btnEnviar = document.getElementById('btnEnviar');

formulario.addEventListener('submit', function(event) {
    event.preventDefault();
    
    const nombreUsuario = document.getElementById('nombre').value;

    // 3. Mostrar un alert al hacer clic (y procesar el form)
    alert("¡Hola " + nombreUsuario + "! Gracias por hacer clic.");
});