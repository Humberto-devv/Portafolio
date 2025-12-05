// Seleccionar todos los botones de categoría
const buttons = document.querySelectorAll('.category-btn');
const elements = document.querySelectorAll('.element:not(.empty)');

// Añadir evento de clic a cada botón
buttons.forEach(button => {
    button.addEventListener('click', () => {
        const category = button.classList[1]; // Obtener la categoría del botón (ej. 'documento', 'all')

        // Si se selecciona "Todos", quitar la clase faded de todos los elementos
        if (category === 'all') {
            elements.forEach(element => {
                element.classList.remove('faded');
            });
        } else {
            // Para cada elemento, añadir o quitar la clase faded según la categoría
            elements.forEach(element => {
                if (element.classList.contains(category)) {
                    element.classList.remove('faded');
                } else {
                    element.classList.add('faded');
                }
            });
        }
    });
});