// Selecciona el elemento del DOM donde se mostrarán los mensajes de aviso o error al usuario
const mensajeDiv = document.querySelector('#mensaje-error');

// Escucha cuando el usuario hace clic en el botón de "Ingresar" o presiona Enter en el formulario
document.querySelector('#formulario-login').addEventListener('submit', async (e) => {
    // Bloquea el comportamiento por defecto del navegador (evita que la página se recargue)
    e.preventDefault();

    // Inicia el bloque try-catch para manejar el flujo de éxito y capturar errores de red o validación
    try {
        // Realiza una petición asíncrona (fetch) hacia la ruta de login de tu API en Node.js
        const res = await fetch('https://caso1-matriculas.onrender.com/api/usuarios/login', {
            method: 'POST', // Define el método de envío como POST para enviar datos sensibles
            headers: { 'Content-Type': 'application/json' }, // Indica al servidor que el cuerpo es un JSON
            body: JSON.stringify({
                // Captura los valores actuales de los inputs de email y password y los convierte a texto JSON
                email: document.querySelector('#email').value,
                password: document.querySelector('#password').value
            })
        });

        // Espera y procesa la respuesta del servidor convirtiéndola de JSON a un objeto JavaScript
        const data = await res.json();

        // Si la respuesta del servidor no es exitosa (ej. status 400 o 401), salta directamente al catch
        if (!res.ok) throw new Error(data.msg || 'Error en el login');

        // ÉXITO: Guarda los datos del usuario (nombre, token, etc.) en el almacenamiento local del navegador
        // Esto permite que el sistema "sepa" quién está conectado aunque cambies de página
        localStorage.setItem('usuario', JSON.stringify(data));

        // Cambia la URL del navegador para llevar al usuario al panel de control (Dashboard)
        window.location.href = 'dashboard.html';

    } catch (error) {
        // ERROR: Si algo falla arriba, se muestra el mensaje de error en el elemento de la interfaz
        mensajeDiv.textContent = error.message;

        // Cambia las clases de CSS para que el mensaje sea visible (asumiendo que error-hidden lo oculta)
        mensajeDiv.classList.remove('error-hidden');
        mensajeDiv.classList.add('error-visible');
        
        // Temporizador: Después de 3 segundos (3000ms), oculta el mensaje automáticamente
        setTimeout(() => {
            mensajeDiv.classList.add('error-hidden');
            mensajeDiv.classList.remove('error-visible');
        }, 3000);
    }
});