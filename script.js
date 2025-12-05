document.getElementById('contact-form').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Mensaje enviado! (Esto es un ejemplo, no se envía de verdad.)');
    // En un sitio real, usarías Fetch o AJAX para enviar el formulario.
});